const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "circuit-"));
const app = require("../local");
let url;
before(async () => {
  await new Promise((resolve) => app.listen(0, "127.0.0.1", resolve));
  url = "http://127.0.0.1:" + app.address().port + "/api/circuit";
});
after(() => {
  app.close();
  fs.rmSync(process.env.DATA_DIR, { recursive: true, force: true });
});
const post = (payload, cookie = "", headers = {}) =>
  fetch(url, {
    method: "POST",
    headers: { cookie, "content-type": "application/json", ...headers },
    body: JSON.stringify(payload),
  });
test("save, isolate, reload, recalculate and delete guest snapshots", async () => {
  const res = await fetch(url),
    first = await res.json();
  assert.equal(first.mode, process.env.MONGODB_URI ? "mongodb" : "file");
  const cookie = res.headers.get("set-cookie").split(";")[0];
  const invoices = first.seeds[0].invoices;
  invoices[4].v = 5000000;
  const req = {
    action: "save",
    idx: 0,
    k: 2,
    ids: ["DA", "CA"],
    invoices,
    total: 1,
  };
  assert.equal((await post(req)).status, 401);
  assert.equal((await post({ ...req, k: 1 }, cookie)).status, 422);
  const saved = await (await post(req, cookie)).json();
  assert.equal(saved.saved[0].total, 35000000);
  assert.deepEqual((await (await fetch(url)).json()).saved, []);
  assert.deepEqual(
    (await (await fetch(url, { headers: { cookie } })).json()).saved,
    saved.saved,
  );
  assert.equal((await post({ action: "clear" }, cookie)).status, 200);
  assert.deepEqual(
    (await (await fetch(url, { headers: { cookie } })).json()).saved,
    [],
  );
});
test("reject invalid data and cross-site writes", async () => {
  for (const invoices of [
    [],
    [{ id: "AA", v: 1, d: true }],
    [{ id: "AB", v: 1.2, d: false }],
    Array(2).fill({ id: "AB", v: 2, d: true }),
    [{ id: "AB", v: -100, d: true }],
  ]) {
    assert.equal((await post({ action: "solve", invoices })).status, 422);
  }
  assert.equal(
    (await post({ action: "clear" }, "", { origin: "https://example.org" }))
      .status,
    403,
  );
  assert.equal((await post({ text: "a".repeat(17000) })).status, 413);
  assert.equal((await fetch(url, { method: "DELETE" })).status, 405);
  assert.equal(
    (await post({}, "", { "content-type": "text/plain" })).status,
    415,
  );
});
test("API returns reproducible EUR amounts", async () => {
  const invoices = [
    { id: "AB", v: 123, d: false },
    { id: "BA", v: 150, d: true },
  ];
  const { plans, currency } = await (
    await post({ action: "solve", invoices, currency: "EUR" })
  ).json();
  assert.equal(currency, "EUR");
  assert.equal(plans[0].total, 246);
});
test("monthly close, scoped graph, conflict protection and tamper detection", async () => {
  const session = async () =>
    (await fetch(url)).headers.get("set-cookie").split(";")[0];
  const cookie = await session(),
    other = await session();
  const ask = async (action, fields = {}, status = 200, user = cookie) => {
    const r = await post({ action, ...fields }, user);
    const json = await r.json();
    assert.equal(r.status, status, JSON.stringify(json).slice(0, 200));
    return json;
  };
  const invoices = require("../lib/engine").data(0);
  const first = (await ask("begin", { token: null, invoices })).round;
  const head = first.history[0];
  assert.deepEqual(head.analytics[1].loops, ["AB", "BC", "CD", "DA"]);
  assert.equal(head.analytics[2].firms[0].receive, 18000000);
  assert.equal(head.plan.budgets[2].total, 38000000);
  const doc = await ask("report", { token: first.token, k: 2 });
  assert((await ask("replay", { document: doc })).current);
  assert.equal((await ask("current", {}, 200, other)).round, null);
  assert.equal(
    (await ask("replay", { document: doc }, 200, other)).recorded,
    false,
  );
  const bad = structuredClone(doc);
  bad.report.offset += 1;
  await ask("replay", { document: bad }, 422);
  bad.sha256 = require("node:crypto")
    .createHash("sha256")
    .update(JSON.stringify(bad.report))
    .digest("hex");
  await ask("replay", { document: bad }, 422);
  const flag = { token: first.token, id: "AB", credit: 500000 };
  const race = await Promise.all([
    post({ action: "flag", ...flag }, cookie),
    post({ action: "flag", ...flag }, cookie),
  ]);
  assert.deepEqual(race.map((r) => r.status).sort(), [200, 409]);
  const pending = (await ask("current")).round;
  assert.equal(pending.pending.creditorClaim, 9500000);
  await ask("report", { token: first.token, k: 2 }, 409);
  await ask("report", { token: pending.token, k: 2 }, 422);
  const next = (
    await ask("decide", { token: pending.token, decision: "accept" })
  ).round;
  assert.equal(next.history[0].plan.budgets[2].total, 36500000);
  assert.equal(next.history[1].plan.budgets[2].total, 38000000);
  assert.equal(next.history[0].plan.budgets[1].total, 32000000);
  assert.equal((await ask("replay", { document: doc })).current, false);
  const doc2 = await ask("report", { token: next.token, k: 2 });
  assert((await ask("replay", { document: doc2 })).current);
  const another = (await ask("flag", { ...flag, token: next.token })).round;
  const rejected = (
    await ask("decide", { token: another.token, decision: "reject" })
  ).round;
  assert.equal(rejected.history[0].plan.budgets[2].total, 36500000);
  assert.equal(rejected.history[0].evidence.decision, "reject");
  assert((await ask("evidence")).checks.flat().every((c) => c.pass));
  await ask("clear");
  assert.equal((await ask("current")).round, null);
});
