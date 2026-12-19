const { MongoClient } = require("mongodb");
const fs = require("node:fs"),
  path = require("node:path");
// Workers sockets belong to one request. Node servers keep their shared pool.
const { AsyncLocalStorage } = require("node:async_hooks");
const requests = new AsyncLocalStorage();
const shared = {};
async function withRequest(run) {
  const state = {};
  return requests.run(state, async () => {
    try {
      return await run();
    } finally {
      await state.client?.close();
    }
  });
}
const mode = process.env.MONGODB_URI
  ? "mongodb"
  : process.env.VERCEL || process.env.CIRCUIT_WORKER
    ? "preview"
    : "file";
async function collection() {
  const state = requests.getStore() || shared;
  if (!state.pending)
    state.pending = (async () => {
      const client = new MongoClient(process.env.MONGODB_URI, {
        maxPoolSize: 4,
        serverSelectionTimeoutMS: 5000,
      });
      try {
        state.client = client;
        await client.connect();
        state.database = client.db(process.env.MONGODB_DB || "circuit");
        const c = client
          .db(process.env.MONGODB_DB || "circuit")
          .collection("guest_scenarios");
        await c.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
        return c;
      } catch (e) {
        await client.close();
        state.pending = null;
        throw e;
      }
    })();
  return state.pending;
}
async function scenarios(owner, op, item) {
  if (mode === "preview") {
    if (op !== "list")
      throw Object.assign(new Error("Add MONGODB_URI to enable saves."), {
        status: 503,
      });
    return [];
  }
  const expiresAt = new Date(Date.now() + 30 * 86400000);
  if (mode === "mongodb") {
    const c = await collection();
    if (op === "clear") {
      await c.deleteOne({ _id: owner });
      return [];
    }
    if (op === "save") {
      const doc = await c.findOneAndUpdate(
        { _id: owner },
        {
          $push: { items: { $each: [item], $position: 0, $slice: 25 } },
          $set: { expiresAt },
        },
        { upsert: true, returnDocument: "after" },
      );
      return doc.items;
    }
    return (
      (await c.findOne({ _id: owner, expiresAt: { $gt: new Date() } }))
        ?.items || []
    );
  }
  const dir = process.env.DATA_DIR || ".data",
    file = path.join(dir, owner + ".json");
  if (op === "clear") {
    fs.rmSync(file, { force: true });
    return [];
  }
  let items = [];
  if (fs.existsSync(file)) {
    const doc = JSON.parse(fs.readFileSync(file, "utf8"));
    if (Date.parse(doc.expiresAt) > Date.now()) items = doc.items;
  }
  if (op === "save") {
    fs.mkdirSync(dir, { recursive: true });
    items = [item, ...items].slice(0, 25);
    fs.writeFileSync(file + ".tmp", JSON.stringify({ items, expiresAt }), {
      mode: 0o600,
    });
    fs.renameSync(file + ".tmp", file);
  }
  return items;
}
module.exports = { scenarios, mode, withRequest };

// Each guest has one active clearing round. The random version is a compare-and-swap token.
// A bounded document holds authoritative revisions. The graph index is derived and expires.
async function readRound(owner) {
  if (mode === "preview") return null;
  if (mode === "mongodb")
    return await (
      await collection()
    ).findOne({ _id: "round:" + owner, expiresAt: { $gt: new Date() } });
  const file = roundFile(owner);
  if (!fs.existsSync(file)) return null;
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  return Date.parse(doc.expiresAt) > Date.now() ? doc : null;
}
function roundFile(owner) {
  return path.join(process.env.DATA_DIR || ".data", "round-" + owner + ".json");
}
function conflict() {
  throw Object.assign(
    new Error("This round changed in another tab. Reload the latest revision."),
    { status: 409 },
  );
}
async function putRound(owner, expected, value) {
  const doc = {
    ...value,
    _id: "round:" + owner,
    expiresAt: new Date(Date.now() + 30 * 86400000),
  };
  if (mode === "mongodb") {
    const c = await collection();
    const match = expected
      ? { token: expected, expiresAt: { $gt: new Date() } }
      : { expiresAt: { $lte: new Date() } };
    try {
      const result = await c.replaceOne({ _id: doc._id, ...match }, doc, {
        upsert: !expected,
      });
      if (!result.matchedCount && !result.upsertedCount) conflict();
    } catch (err) {
      if (err.code === 11000) conflict();
      throw err;
    }
  } else {
    const file = roundFile(owner);
    let old = fs.existsSync(file)
      ? JSON.parse(fs.readFileSync(file, "utf8"))
      : null;
    if (
      (old && Date.parse(old.expiresAt) > Date.now() ? old.token : null) !==
      expected
    )
      conflict();
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file + ".tmp", JSON.stringify(doc), { mode: 0o600 });
    fs.renameSync(file + ".tmp", file);
  }
}

async function edges() {
  const state = requests.getStore() || shared;
  await collection();
  const db = state.database;
  const graph = db.collection("clearing_edges");
  if (!state.graphReady)
    state.graphReady = Promise.all([
      graph.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      graph.createIndex({ owner: 1, run: 1, from: 1 }),
    ]).catch((err) => {
      state.graphReady = null;
      throw err;
    });
  await state.graphReady;
  return graph;
}
async function clearRound(owner) {
  if (mode === "mongodb") {
    await (await collection()).deleteOne({ _id: "round:" + owner });
    await (await edges()).deleteMany({ owner });
  } else if (mode === "file") fs.rmSync(roundFile(owner), { force: true });
}
module.exports.roundStore = {
  readRound,
  putRound,
  edges,
  clearRound,
  conflict,
};
