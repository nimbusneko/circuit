const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { data, compute } = require("../lib/engine");
for (const variant of ["Master", "Short"])
  test(
    variant + " prompt inputs and expected results match the working solver",
    () => {
      const prompt = readFileSync(
        path.join(__dirname, "../docs/CIRCUIT_" + variant + "_Prompt.txt"),
        "utf8",
      );
      const lines = prompt
        .split(/\r?\n/)
        .filter((line) => line.includes(" => "));
      assert.equal(lines.length, 4);
      lines.forEach((line, index) => {
        const [, values, answers] = line.split(/ \| | => /);
        const rows = values
          .split(" ")
          .map((token) => ({
            id: token.slice(0, 2),
            v: parseInt(token.slice(2), 10) * 100000,
            d: token.endsWith("*"),
          }));
        assert.deepEqual(rows, data(index));
        const { plans } = compute(rows);
        assert.deepEqual(
          [0, 1, 2, 3].map(
            (k) => plans.find((p) => p.ids.length <= k).total / 100000,
          ),
          answers.split(",").map(Number),
        );
        if (!index) {
          rows[0].v -= 500000;
          const plan = compute(rows).plans.find((p) => p.ids.length <= 2);
          assert.equal(plan.total, 36500000);
          assert.equal(rows.reduce((s, e) => s + e.v, 0) - plan.total, 9000000);
        }
      });
    },
  );
