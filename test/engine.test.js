const { test } = require("node:test");
const assert = require("node:assert/strict");
const { compute, data, seeds, solve } = require("../lib/engine");
test("four networks and four review budgets", () => {
  const expected = [
    [0, 320, 380, 380],
    [0, 0, 300, 300],
    [0, 80, 80, 200],
    [0, 900, 1300, 1300],
  ];
  expected.forEach((vs, i) =>
    vs.forEach((v, k) => {
      const best = seeds[i].plans.find((p) => p.ids.length <= k);
      assert.equal(best.total, v * 100000);
      assert(best.verified);
    }),
  );
  assert.deepEqual(seeds[2].plans[0].ids, ["BC", "CD", "DA"]);
  assert.deepEqual(seeds[1].plans.find((p) => p.ids.length <= 1).ids, []);
});
test("exact solver vs brute force over 1,000 reproducible tiny networks", () => {
  let seed = 42;
  const random = (n) => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return Math.floor((n * seed) / 2 ** 32);
  };
  for (let t = 0; t < 1000; t++) {
    const pairs = [];
    for (let i of "ABCDE")
      for (let j of "ABCDE") if (i !== j) pairs.push(i + j);
    const edges = Array.from({ length: 7 }, () => ({
      id: pairs.splice(random(pairs.length), 1)[0],
      v: 1 + random(3),
      d: false,
    }));
    let best = 0;
    const bal = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    function visit(i, score) {
      if (i === edges.length) {
        if (score > best && !Object.values(bal).some(Boolean)) best = score;
        return;
      }
      const {
        id: [a, b],
        v,
      } = edges[i];
      for (let j = 0; j <= v; j++) {
        bal[a] -= j;
        bal[b] += j;
        visit(i + 1, score + j);
        bal[a] += j;
        bal[b] -= j;
      }
    }
    visit(0, 0);
    const p = solve(edges, []);
    assert.equal(p.total, best);
    assert(p.verified);
  }
});
test("maximum eligible set and 93 budgeted combinations", () => {
  const r = compute(
    ["AB", "BC", "CD", "DE", "EF", "FG", "GH", "HA"].map((id) => ({
      id,
      d: true,
      v: 135,
    })),
  );
  assert.equal(r.plans.length, 93);
  assert.equal(r.plans[0].total, 0);
  assert.equal(r.all.total, 1080);
});
test("non-zero baseline and fractional currency", () => {
  const rows = data(0);
  rows[2].d = false;
  rows[4].v = 123;
  const { plans } = compute(rows);
  assert.equal(plans[0].total - plans[1].total, 123);
});
