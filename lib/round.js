const { randomUUID, createHash } = require("node:crypto");
const { isDeepStrictEqual } = require("node:util");
const { compute, check } = require("./engine");
const {
  mode,
  roundStore: { readRound, putRound, edges, conflict },
} = require("./store");
const benchmarks = require("../real-results.json");
const SOLVER = "circulation-2";
const stamp = () => new Date().toISOString();
const sum = (rows) => rows.reduce((s, e) => s + e.v, 0);
function plans(input) {
  const { invoices, plans: options } = compute(input);
  const baseline = options.find((p) => !p.ids.length);
  return {
    invoices,
    gross: sum(invoices),
    baseline: baseline.total,
    options: options.length,
    budgets: [0, 1, 2, 3].map((k) => {
      const p = options.find((x) => x.ids.length <= k);
      const separate = p.ids.reduce(
        (s, id) =>
          s +
          options.find((o) => o.ids.length === 1 && o.ids[0] === id).total -
          baseline.total,
        0,
      );
      return { ...p, k, interaction: p.total - baseline.total - separate };
    }),
  };
}
function localGraph(rows) {
  const firms = {},
    loops = [];
  for (const { from, to, v, eligible, id } of rows) {
    for (const u of [from, to]) firms[u] ??= { firm: u, pay: 0, receive: 0 };
    firms[from].pay += v;
    firms[to].receive += v;
    if (!eligible) continue;
    const seen = new Set([to]);
    for (const u of seen)
      for (const e of rows) if (e.eligible && e.from === u) seen.add(e.to);
    if (seen.has(from)) loops.push(id);
  }
  return {
    firms: Object.values(firms).sort((a, b) => a.firm.localeCompare(b.firm)),
    loops: loops.sort(),
  };
}
async function analyse(owner, run, plan) {
  const byBudget = plan.budgets.map(({ ids, k }) =>
    plan.invoices.map(({ id, v, d }) => ({
      owner,
      run,
      k,
      id,
      v,
      from: id[0],
      to: id[1],
      eligible: !d || ids.includes(id),
    })),
  );
  if (mode !== "mongodb") return byBudget.map(localGraph);
  const graph = await edges(),
    expiresAt = new Date(Date.now() + 3600000);
  await graph.insertMany(byBudget.flat().map((e) => ({ ...e, expiresAt })));
  // Follow eligible paths from each creditor. A return to its debtor makes this edge cyclic.
  const results = await Promise.all(
    byBudget.map(async (rows, k) => {
      const scope = { owner, run, k };
      const [result] = await graph
        .aggregate(
          [
            { $match: scope },
            {
              $facet: {
                firms: [
                  {
                    $project: {
                      party: [
                        { firm: "$from", pay: "$v", receive: 0 },
                        { firm: "$to", pay: 0, receive: "$v" },
                      ],
                    },
                  },
                  { $unwind: "$party" },
                  {
                    $group: {
                      _id: "$party.firm",
                      pay: { $sum: "$party.pay" },
                      receive: { $sum: "$party.receive" },
                    },
                  },
                  { $project: { _id: 0, firm: "$_id", pay: 1, receive: 1 } },
                  { $sort: { firm: 1 } },
                ],
                loops: [
                  { $match: { eligible: true } },
                  {
                    $graphLookup: {
                      from: "clearing_edges",
                      startWith: "$to",
                      connectFromField: "to",
                      connectToField: "from",
                      maxDepth: 7,
                      restrictSearchWithMatch: { ...scope, eligible: true },
                      as: "reach",
                    },
                  },
                  { $match: { $expr: { $in: ["$from", "$reach.to"] } } },
                  { $sort: { id: 1 } },
                  { $project: { _id: 0, id: 1 } },
                ],
              },
            },
          ],
          { maxTimeMS: 4000 },
        )
        .toArray();
      const value = {
        firms: result.firms,
        loops: result.loops.map((x) => x.id),
      };
      if (!isDeepStrictEqual(value, localGraph(rows)))
        throw Error("Database graph mismatch");
      return value;
    }),
  );
  return results;
}
function receipt(rev, k) {
  const p = rev.plan,
    choice = p.budgets[k];
  return {
    schema: "CIRCUIT simulation v2",
    solver: SOLVER,
    network: rev.network,
    revision: rev.number,
    run: rev.run,
    calculated: rev.at,
    currency: "INR",
    unit: "paise",
    budget: k,
    selected: choice.ids,
    baseline: p.baseline,
    gross: p.gross,
    offset: choice.total,
    remaining: p.gross - choice.total,
    interaction: choice.interaction,
    evidence: rev.evidence,
    invoices: p.invoices.map((e, i) => ({
      ...e,
      offset: choice.x[i],
      remaining: e.v - choice.x[i],
    })),
    balances: choice.balances,
    cycleEdges: rev.analytics[k].loops,
    assumptions:
      "Fictional data. Each selected dispute resolves. Equal effort, partial offsets and participant consent assumed. No payments or legal settlement.",
  };
}
function digest(body) {
  return createHash("sha256").update(JSON.stringify(body)).digest("hex");
}
function replay(doc) {
  check(
    doc && doc.report && typeof doc.sha256 === "string",
    "Choose a CIRCUIT JSON report.",
  );
  const r = doc.report;
  check(Number.isInteger(r.budget) && r.budget >= 0 && r.budget <= 3);
  check(
    digest(r) === doc.sha256,
    "Report checksum failed. The file has changed.",
  );
  const p = plans(r.invoices),
    analytics = p.budgets.map((b) =>
      localGraph(
        p.invoices.map((e) => ({
          from: e.id[0],
          to: e.id[1],
          id: e.id,
          v: e.v,
          eligible: !e.d || b.ids.includes(e.id),
        })),
      ),
    );
  const ref = receipt(
    {
      plan: p,
      analytics,
      network: r.network,
      number: r.revision,
      run: r.run,
      at: r.calculated,
      evidence: r.evidence,
    },
    r.budget,
  );
  check(isDeepStrictEqual(r, ref), "Recalculation disagrees with report.");
  return { reproduced: true, total: r.offset };
}
function present(doc) {
  if (!doc) return { round: null };
  const { token, network, history, pending } = doc;
  return { round: { token, network, history, pending } };
}
async function revision(owner, network, number, rows, evidence) {
  const plan = plans(rows),
    run = randomUUID();
  const analytics = await analyse(owner, run, plan);
  return { network, number, at: stamp(), run, plan, analytics, evidence };
}
function proof() {
  const expected = [
    [0, 320, 380, 380],
    [0, 0, 300, 300],
    [0, 80, 80, 200],
    [0, 900, 1300, 1300],
  ];
  return {
    reference: benchmarks,
    checks: expected.map((answers, i) => {
      const r = plans(require("./engine").data(i));
      return answers.map((a, k) => ({
        expected: a * 100000,
        actual: r.budgets[k].total,
        pass: r.budgets[k].verified && a * 100000 === r.budgets[k].total,
      }));
    }),
  };
}
async function round(owner, b) {
  if (b.action === "evidence") return proof();
  if (mode === "preview")
    throw Object.assign(
      new Error("Configure MONGODB_URI to enable persistent clearing rounds."),
      { status: 503 },
    );
  const old = await readRound(owner);
  if (b.action === "current") return present(old);
  if (b.action === "replay") {
    const result = replay(b.document),
      r = b.document.report;
    const match = old?.history.find((h) => h.run === r.run);
    const recorded = !!match && isDeepStrictEqual(receipt(match, r.budget), r);
    return {
      ...result,
      recorded,
      current: recorded && !old.pending && old.history[0].run === r.run,
    };
  }
  if ((old?.token ?? null) !== b.token) conflict();
  const next = {
    token: randomUUID(),
    network: old?.network || randomUUID(),
    history: old?.history || [],
    pending: null,
  };
  const head = old?.history[0];
  if (b.action === "begin") {
    const rows = compute(b.invoices).invoices;
    check(rows.every((e) => e.v <= 999999999));
    next.network = randomUUID();
    next.history = [await revision(owner, next.network, 1, rows, null)];
  } else {
    check(old, "Begin a round first.");
    if (b.action === "report") {
      check(!old.pending, "Review the evidence before export.");
      check(Number.isInteger(b.k) && b.k >= 0 && b.k <= 3);
      const report = receipt(head, b.k),
        doc = { report, sha256: digest(report) };
      replay(doc);
      if ((await readRound(owner))?.token !== b.token) conflict();
      return doc;
    }
    if (b.action === "flag") {
      check(!old.pending, "Resolve the existing discrepancy.");
      const row = head.plan.invoices.find((e) => e.id === b.id);
      check(
        row &&
          Number.isSafeInteger(b.credit) &&
          b.credit > 0 &&
          b.credit < row.v,
        "The credit must be positive and below the balance.",
      );
      next.pending = {
        id: row.id,
        debtorClaim: row.v,
        creditorClaim: row.v - b.credit,
        credit: b.credit,
        source: "CN-" + row.id + "-" + (head.number + 1),
        reported: stamp(),
      };
    } else {
      check(
        b.action === "decide" &&
          old.pending &&
          ["accept", "reject"].includes(b.decision),
        "Check the pending credit note.",
      );
      const evidence = { ...old.pending, decision: b.decision };
      const rows = head.plan.invoices.map((e) =>
        e.id === evidence.id && b.decision === "accept"
          ? { ...e, v: evidence.creditorClaim }
          : e,
      );
      next.history = [
        await revision(owner, next.network, head.number + 1, rows, evidence),
        ...old.history,
      ].slice(0, 12);
    }
  }
  await putRound(owner, b.token, next);
  return present(next);
}
module.exports = { round, proof, replay };
