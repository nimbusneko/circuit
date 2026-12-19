const cases = [
  ["Shared Capacity", "AB100 BC100 CA100* CD80 DA80*"],
  ["Interdependent Disputes", "AB100 BC100* CA100*"],
  ["Review Budget", "AB50 BC50* CD50* DA50* EF40 FE40*"],
  ["Industrial Cluster", "AB500 BC400 CA300* CD100 DA100*"],
  ["First loop", "AB100 BC100 CA100*"],
];
function data(index) {
  return cases[index][1].split(" ").map((i) => ({
    id: i.slice(0, 2),
    v: parseInt(i.slice(2)) * 100000,
    d: i.endsWith("*"),
  }));
}
const sum = (a) => a.reduce((b, c) => b + c, 0),
  names = (e) =>
    [
      ...new Set(
        e
          .map((x) => x.id)
          .join("")
          .split(""),
      ),
    ].sort();
function solve(e, ids) {
  const v = names(e),
    n = v.length,
    cap = e.map((a) => (a.d && !ids.includes(a.id) ? 0 : a.v)),
    x = e.map(() => 0);
  let ok = false;
  for (let z = 0; z < 500; z++) {
    const r = [];
    e.forEach(({ id }, j) => {
      if (cap[j] > x[j]) r.push([id[0], id[1], -1, j, cap[j] - x[j]]);
      if (x[j]) r.push([id[1], id[0], 1, j, x[j]]);
    });
    let d = {},
      prev = {},
      end;
    v.forEach((u) => (d[u] = 0));
    for (let i = 0; i < n; i++) {
      end = null;
      for (let a of r) {
        let [u, w, c] = a;
        if (d[w] > d[u] + c) {
          d[w] = d[u] + c;
          prev[w] = a;
          end = w;
        }
      }
    }
    if (!end) {
      ok = true;
      break;
    }
    for (let i = 0; i < n; i++) end = prev[end][0];
    let t = end,
      loop = [];
    do {
      loop.push(prev[t]);
      t = prev[t][0];
    } while (t !== end);
    let delta = Math.min(...loop.map((a) => a[4]));
    for (let a of loop) x[a[3]] -= delta * a[2];
  }
  if (!ok) throw Error("Calculation incomplete");
  let dist = v.map((_, i) => v.map((_, j) => (i === j ? 0 : Infinity)));
  e.forEach(({ id }, j) => {
    let a = v.indexOf(id[0]),
      b = v.indexOf(id[1]);
    if (cap[j] > x[j]) dist[a][b] = -1;
    if (x[j]) dist[b][a] = Math.min(dist[b][a], 1);
  });
  for (let k = 0; k < n; k++)
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++)
        dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
  const balances = v.map((u) => {
    let net = (t) =>
      sum(
        e.map(
          ({ id, v }, i) => (v - t * x[i]) * ((id[1] === u) - (id[0] === u)),
        ),
      );
    return [u, net(0), net(1)];
  });
  return {
    ids,
    x,
    total: sum(x),
    balances,
    verified:
      balances.every(([, a, b]) => a === b) &&
      dist.every((a, i) => a[i] >= 0) &&
      x.every((f, j) => 0 <= f && f <= cap[j]),
  };
}
function rank(e, k) {
  let sets = [[]];
  for (let a of e)
    if (a.d)
      sets.push(
        ...sets.filter((x) => x.length < k).map((x) => x.concat(a.id).sort()),
      );
  return sets
    .map((x) => solve(e, x))
    .sort(
      (a, b) =>
        b.total - a.total ||
        a.ids.length - b.ids.length ||
        (a.ids.join("") < b.ids.join("") ? -1 : 1),
    );
}
function check(test, message = "Invalid request") {
  if (!test) throw Object.assign(new Error(message), { status: 422 });
}
// Public API edges use a two-letter directed pair as their unique invoice key.
function validate(rows) {
  check(
    Array.isArray(rows) && rows.length >= 1 && rows.length <= 16,
    "Use 1–16 invoices.",
  );
  const invoices = rows.map((row) => {
    check(
      row &&
        typeof row.id === "string" &&
        /^[A-H]{2}$/.test(row.id) &&
        row.id[0] !== row.id[1],
      "Use different parties A–H.",
    );
    check(
      Number.isSafeInteger(row.v) && row.v >= 1 && row.v <= 1e12,
      "Amount outside supported range.",
    );
    check(typeof row.d === "boolean", "Provide dispute status.");
    return { id: row.id, v: row.v, d: row.d };
  });
  check(
    new Set(invoices.map((i) => i.id)).size === invoices.length,
    "Duplicate invoice pair.",
  );
  check(invoices.filter((i) => i.d).length <= 8, "At most eight disputes.");
  return invoices;
}
function compute(rows) {
  const invoices = validate(rows),
    plans = rank(invoices, 3);
  const all = solve(
    invoices,
    invoices
      .filter((r) => r.d)
      .map((r) => r.id)
      .sort(),
  );
  if (!all.verified || plans.some((p) => !p.verified))
    throw new Error("Unverified result");
  return { invoices, plans, all };
}
const seeds = cases.map((_, idx) => compute(data(idx)));
function snapshot(body) {
  const { idx, k, ids } = body;
  check(Number.isInteger(idx) && idx >= 0 && idx <= seeds.length);
  check(
    Number.isInteger(k) &&
      k >= 0 &&
      k <= 3 &&
      Array.isArray(ids) &&
      ids.length <= k &&
      ids.every((i) => typeof i === "string" && /^[A-H]{2}$/.test(i)),
  );
  const rows = validate(body.invoices),
    base = idx === seeds.length ? rows : data(idx);
  check(
    rows.length === base.length &&
      rows.every((r, i) => r.id === base[i].id && r.v <= 999999999),
    "Invalid sample revision.",
  );
  const result = compute(rows),
    plan = result.plans.find(
      (x) => x.ids.join("+") === [...ids].sort().join("+"),
    );
  check(plan, "Invalid selection.");
  return {
    idx,
    k,
    ids: plan.ids,
    invoices: rows,
    total: plan.total,
    allocation: plan.x,
    version: 1,
  };
}
module.exports = { compute, solve, seeds, check, snapshot, data };
