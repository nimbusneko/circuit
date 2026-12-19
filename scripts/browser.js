const { chromium } = require("@playwright/test");
const assert = require("node:assert/strict");
async function main() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
    args: ["--disable-dev-shm-usage"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1366, height: 900 },
    });
    page.setDefaultTimeout(4000);
    let errors = [];
    page.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e.stack);
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    const load = () => page.goto("http://127.0.0.1:3000/");
    const click = async (a) =>
      page
        .locator('[data-act="' + a + '"]:visible')
        .first()
        .click();
    const button = (name) =>
      page.getByRole("button", { name, exact: true }).first().click();
    const ss = async (name) => {
      if (process.env.CAPTURE) await page.waitForTimeout(450);
      if (process.env.CAPTURE)
        await page.screenshot({
          path: process.env.CAPTURE + "/" + name + ".png",
        });
    };
    await load();
    await page.locator(".landing").waitFor();
    await ss("home");
    await click("setDemo1");
    assert((await page.locator("body").innerText()).includes("₹3,00,000"));
    await click("setDemo0");
    await click("overview");
    await ss("overview");
    await click("proof");
    await page.getByText("16 of 16 checks passed on this server").waitFor();
    await button("Close");
    await click("round");
    await button("Start with this network");
    await button("Budget 2");
    const panel = page.locator("dialog");
    assert((await panel.innerText()).includes("₹3,80,000"));
    const oldDownload = page.waitForEvent("download");
    await button("Download certificate");
    const oldPath = await (await oldDownload).path();
    await button("Review credit note");
    await button("Flag discrepancy");
    await panel.getByText(/Stale plan/).waitFor();
    assert.equal(await panel.getByText("Download certificate").count(), 0);
    await button("Accept and recalculate");
    await panel.getByText("₹3,65,000", { exact: true }).first().waitFor();
    await ss("round");
    await page.setViewportSize({ width: 390, height: 844 });
    await ss("roundmobile");
    assert(await panel.evaluate((n) => n.scrollWidth <= n.clientWidth + 1));
    await button("Check a report");
    await panel.locator("input").setInputFiles(oldPath);
    await panel.getByText(/Historical or pending/).waitFor();
    await button("Back to round");
    await button("Open plan in workspace");
    await page.waitForFunction(
      () =>
        location.hash === "#planner" &&
        document.body.innerText.includes("₹3,65,000"),
    );
    await page.setViewportSize({ width: 1366, height: 900 });
    await click("samples");
    await button("Shared Capacity");
    await click("overview");

    for (let a of [
      "network",
      "invoices",
      "lab",
      "planner",
      "verify",
      "scenarios",
      "overview",
    ])
      await click(a);
    await click("planner");
    await click("budget2");
    assert((await page.locator("body").innerText()).includes("₹3,80,000"));
    await click("invoices");
    await click("billDA");
    await button("Edit invoice");
    await page.locator('input[name="amount"]').fill("50000");
    await button("Recalculate");
    await page.waitForFunction(
      () =>
        document.body.innerText.includes("₹50,000") &&
        !document.querySelector("#app").inert,
    );
    await click("planner");
    await ss("planner");
    assert((await page.locator("body").innerText()).includes("₹3,50,000"));
    await click("save");
    await button("View scenarios");
    await page.reload();
    await click("open0");
    await page.waitForFunction(
      () =>
        location.hash === "#overview" &&
        document.body.innerText.includes("₹3,50,000"),
    );
    await page.setViewportSize({ width: 390, height: 844 });
    await ss("mobile");
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await click("menu");
    await button("Invoices");
    const exportReady = page.waitForEvent("download");
    await click("export");
    assert((await exportReady).suggestedFilename().endsWith(".csv"));
    await click("importCSV");
    await page
      .locator("textarea")
      .fill("debtor,creditor,amount,disputed\nA,B,1,no\nA,B,2,no");
    await button("Replace draft and calculate");
    assert(
      (await page.locator("form [role=alert]").innerText()).includes("line 3"),
    );
    await page.locator("input[type=file]").setInputFiles("public/example.csv");
    await page.waitForFunction(() =>
      document.querySelector("textarea").value.includes("125000"),
    );
    await button("Replace draft and calculate");
    await page.waitForFunction(() =>
      document.body.innerText.includes("Imported CSV"),
    );
    await click("save");
    await button("View scenarios");
    await page.reload();
    await click("open0");
    await page.waitForFunction(
      () =>
        location.hash === "#overview" &&
        document.body.innerText.includes("₹3,20,000"),
    );
    await ss("import");
    await click("menu");
    await button("Preferences");
    await button("Delete saved scenarios");
    await button("Delete scenarios");
    await page.getByText("Scenarios deleted", { exact: true }).waitFor();
    await button("Close");
    assert.equal(
      await page.evaluate(
        async () => (await (await fetch("/api/circuit")).json()).saved.length,
      ),
      0,
    );
    await page.setViewportSize({ width: 1366, height: 900 });
    await click("home");
    for (const [i, amount] of [
      "₹3,20,000",
      "₹3,00,000",
      "₹2,00,000",
      "₹13,00,000",
    ].entries()) {
      await click("sample" + i);
      assert((await page.locator("body").innerText()).includes(amount));
      await click("home");
    }
    assert.deepEqual(errors, []);
    console.log("Browser smoke passed");
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
