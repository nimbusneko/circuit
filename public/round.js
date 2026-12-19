// This script shares the reference UI's dialog, money formatter and routing helpers.
let liveRound = null,
  reviewK = 2,
  viewing = 0,
  processing = false;
function panel(title) {
  if (dialog.open) dialog.close();
  dialog.classList.add("round");
  dialog.replaceChildren();
  const header = document.createElement("header");
  const h = document.createElement("h2");
  h.textContent = title;
  h.id = "modal-title";
  dialog.setAttribute("aria-labelledby", h.id);
  const close = document.createElement("button");
  close.textContent = "Close";
  close.onclick = () => dialog.close();
  header.append(h, close);
  const main = document.createElement("div");
  main.className = "rdBody";
  dialog.append(header, main);
  dialog.showModal();
  dialog.scrollTop = 0;
  return main;
}
function element(root, tag, text, cls = "") {
  const n = document.createElement(tag);
  n.textContent = text;
  n.className = cls;
  root.append(n);
  return n;
}
function control(root, label, action, main = false) {
  const b = element(root, "button", label, main ? "main" : "");
  b.type = "button";
  b.onclick = action;
  return b;
}
function rdTable(root, cols, rows) {
  const wrap = element(root, "div", "", "rdScroll");
  const table = element(wrap, "table", "");
  const header = table.createTHead().insertRow();
  cols.forEach((c) => element(header, "th", c));
  const body = table.createTBody();
  for (const row of rows) {
    const tr = body.insertRow();
    row.forEach((c) => element(tr, "td", c));
  }
}
const delta = (n) => (n > 0 ? "+" : "") + fmt(n);
async function perform(work) {
  if (processing) return;
  processing = true;
  dialog.setAttribute("aria-busy", "true");
  const onCancel = (e) => e.preventDefault();
  dialog.addEventListener("cancel", onCancel);
  try {
    await work();
  } catch (e) {
    const m = panel(
      e.status === 409
        ? "A newer revision exists"
        : "Could not complete this step",
    );
    element(m, "p", e.message);
    control(m, "Refresh round", () => roundView("current"), true);
    control(m, "Validation & evidence", evidenceView);
  } finally {
    processing = false;
    dialog.removeEventListener("cancel", onCancel);
    dialog.removeAttribute("aria-busy");
  }
}
async function roundView(action = "current", fields = {}) {
  return perform(async () => {
    const r = await request({
      action,
      token: liveRound?.token ?? null,
      ...fields,
    });
    liveRound = r.round;
    viewing = 0;
    showRound();
  });
}
function begin() {
  const invoices = activeData();
  if (
    liveRound &&
    !confirm(
      "Replace this round and its revision history with a copy of the workspace? Saved scenarios will remain.",
    )
  )
    return;
  reviewK = Math.max(1, Math.min(S.k || 2, 3));
  return roundView("begin", { invoices });
}
function showRound() {
  const m = panel("Monthly clearing round");
  if (!liveRound) {
    element(
      m,
      "p",
      "You coordinate this month’s reviews for a small-business association. Check the two ledgers before sharing a proposed offset. No money moves.",
    );
    element(
      m,
      "h3",
      cases[S.idx][0] + " · " + activeData().length + " invoices",
    );
    element(
      m,
      "p",
      "Start with a copy of the current workspace. In Shared Capacity, choose two reviews and test a ₹5,000 credit note on AB. Compare the revised plan with the original.",
    );
    control(m, "Start with this network", begin, true);
    control(m, "Check a report", replayForm);
    return;
  }
  const { history: versions, pending } = liveRound;
  const rev = versions[viewing],
    previous = versions[viewing + 1];
  const { plan, analytics } = rev,
    choice = plan.budgets[reviewK],
    before = previous?.plan.budgets[reviewK],
    analysis = analytics[reviewK];
  const stale = !!pending || viewing > 0;
  const meta = element(m, "div", "", "rdFlex");
  element(
    meta,
    "b",
    "Revision " +
      rev.number +
      " · " +
      (viewing ? "Historical" : pending ? "Review required" : "Current"),
    stale ? "rdAmber" : "rdGreen",
  );
  const sel = element(meta, "select", "");
  sel.ariaLabel = "Revision history";
  versions.forEach((v, i) =>
    sel.add(new Option("Revision " + v.number, i, false, i === viewing)),
  );
  sel.onchange = () => {
    viewing = +sel.value;
    showRound();
  };
  control(meta, "Refresh", () => roundView());
  if (stale)
    element(
      m,
      "p",
      viewing
        ? "This snapshot is read-only. Return to the current revision to issue a report."
        : "Stale plan. A new credit note conflicts with this ledger. Figures below reflect the last agreed amounts. Reconcile before export.",
      "rdWarn",
    );
  if (pending && !viewing) {
    const p = pending;
    element(
      m,
      "h3",
      p.source + " · " + firms[p.id[0]] + " → " + firms[p.id[1]],
    );
    rdTable(
      m,
      ["Debtor ledger", "Creditor ledger", "Credit note"],
      [[fmt(p.debtorClaim), fmt(p.creditorClaim), fmt(p.credit)]],
    );
    element(
      m,
      "p",
      "Reported " +
        new Date(p.reported).toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
        }) +
        " IST. Accept the lower amount if both sides agree. Reject to retain the previous amount. The dispute flag stays unchanged.",
    );
    const actions = element(m, "div", "", "rdFlex");
    control(
      actions,
      "Accept and recalculate",
      () => roundView("decide", { decision: "accept" }),
      true,
    );
    control(actions, "Reject note", () =>
      roundView("decide", { decision: "reject" }),
    );
  }
  if (rev.evidence) {
    const p = rev.evidence;
    element(
      m,
      "p",
      p.source +
        " · " +
        (p.decision === "accept" ? "Accepted" : "Rejected") +
        " · Debtor " +
        fmt(p.debtorClaim) +
        " · Creditor " +
        fmt(p.creditorClaim) +
        " · Credit " +
        fmt(p.credit),
    );
  }
  const budgets = element(m, "div", "", "rdFlex");
  element(budgets, "b", "Review limit");
  for (let k = 0; k <= 3; k++) {
    const b = control(
      budgets,
      String(k),
      () => {
        reviewK = k;
        showRound();
      },
      k === reviewK,
    );
    b.ariaLabel = "Budget " + k;
    b.setAttribute("aria-pressed", k === reviewK);
  }
  const metrics = element(m, "div", "", "rdMetrics");
  for (const [key, val] of [
    ["Proposed offset", fmt(choice.total)],
    ["Extra over baseline", fmt(choice.total - plan.baseline)],
    ["Remaining", fmt(plan.gross - choice.total)],
  ]) {
    const box = element(metrics, "div", "");
    element(box, "span", key);
    element(box, "strong", val);
  }
  element(
    m,
    "h3",
    choice.ids.length
      ? "Review " + choice.ids.join(" + ")
      : "No reviews needed for this optimum",
  );
  element(
    m,
    "p",
    "Gross " +
      fmt(plan.gross) +
      " · Current offset " +
      fmt(plan.baseline) +
      " · " +
      (analysis.loops.length
        ? "Eligible loop edges " + analysis.loops.join(", ")
        : "No eligible loops"),
  );
  if (choice.interaction)
    element(
      m,
      "p",
      choice.interaction > 0
        ? "Combined reviews unlock " +
            fmt(choice.interaction) +
            " beyond their separate gains."
        : "Shared capacity reduces the combined gain by " +
            fmt(-choice.interaction) +
            ".",
    );
  if (before) {
    element(
      m,
      "p",
      "Compared with revision " +
        previous.number +
        " at this budget, offset changes by " +
        delta(choice.total - before.total) +
        ". Previous choice — " +
        (before.ids.join(" + ") || "no action") +
        ".",
      "rdInfo",
    );
  }
  const actions = element(m, "div", "", "rdFlex");
  if (!stale) {
    control(actions, "Review credit note", creditForm, true);
    control(actions, "Download certificate", downloadReport);
    control(actions, "Open plan in workspace", () => {
      if (
        S.dirty &&
        !confirm(
          "Replace your unsaved workspace draft with the current clearing plan?",
        )
      )
        return;
      const invoices = plan.invoices;
      const idx = samples.findIndex(
        (s) =>
          s.invoices.map((e) => e.id).join() ===
          invoices.map((e) => e.id).join(),
      );
      dialog.close();
      runTask("Opening revision…", async () => {
        const custom = await request({ action: "solve", invoices });
        Object.assign(S, {
          idx: idx < 0 ? 5 : idx,
          k: reviewK,
          select: choice.ids.join("+"),
          lab: choice.ids.slice(),
          custom,
          dirty: false,
        });
        update();
        visit("planner");
      });
    });
  }
  control(actions, "Check a report", replayForm);
  element(m, "h3", "Invoice allocation");
  rdTable(
    m,
    ["Invoice", "Outstanding", "Offset", "Remaining", "Change vs prior"],
    plan.invoices.map((row, i) => [
      row.id +
        (row.d
          ? choice.ids.includes(row.id)
            ? " · reviewed"
            : " · blocked"
          : ""),
      fmt(row.v),
      fmt(choice.x[i]),
      fmt(row.v - choice.x[i]),
      before ? delta(choice.x[i] - before.x[i]) : "—",
    ]),
  );
  element(m, "h3", "Company exposure");
  rdTable(
    m,
    ["Business", "Payable", "Receivable", "Net before", "Net after"],
    analysis.firms.map((f) => [
      firms[f.firm],
      fmt(f.pay),
      fmt(f.receive),
      ...choice.balances
        .find((b) => b[0] === f.firm)
        .slice(1)
        .map(fmt),
    ]),
  );
  element(
    m,
    "p",
    (storageMode === "mongodb"
      ? "MongoDB aggregation and graph traversal"
      : "Local graph calculation") +
      " · " +
      plan.options +
      " review sets evaluated across all budgets. This round is separate from workspace edits. Only the latest 12 revisions are retained.",
  );
  const bottom = element(m, "div", "", "rdFlex");
  control(bottom, "Validation & evidence", evidenceView);
  control(bottom, "Replace with workspace", begin);
}
function creditForm() {
  const m = panel("Review a credit note");
  element(
    m,
    "p",
    "Simulate a creditor reporting a lower receivable. The saved plan becomes stale until a coordinator accepts or rejects the note.",
  );
  const select = element(m, "select", "");
  select.ariaLabel = "Invoice to reconcile";
  const rows = liveRound.history[0].plan.invoices;
  for (const r of rows)
    select.add(
      new Option(
        r.id +
          " · " +
          firms[r.id[0]] +
          " → " +
          firms[r.id[1]] +
          " · " +
          fmt(r.v),
        r.id,
      ),
    );
  const label = element(m, "label", "Credit amount (₹)");
  const input = element(label, "input", "");
  input.type = "number";
  input.min = "0.01";
  input.step = "0.01";
  input.value = "5000";
  const preview = element(m, "p", "", "rdInfo");
  function show() {
    const row = rows[select.selectedIndex],
      credit = Math.round(+input.value * 100);
    input.max = (row.v - 1) / 100;
    preview.textContent =
      credit > 0 && credit < row.v
        ? "Debtor reports " +
          fmt(row.v) +
          ". Creditor reports " +
          fmt(row.v - credit) +
          "."
        : "Enter a positive credit below the invoice balance.";
  }
  select.onchange = input.oninput = show;
  show();
  input.required = true;
  control(
    m,
    "Flag discrepancy",
    () => {
      if (input.reportValidity())
        roundView("flag", {
          id: select.value,
          credit: Math.round(+input.value * 100),
        });
    },
    true,
  );
  control(m, "Back to round", showRound);
}
function downloadReport() {
  perform(async () => {
    const doc = await request({
      action: "report",
      token: liveRound.token,
      k: reviewK,
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(doc, null, 2)], { type: "application/json" }),
    );
    link.download =
      "CIRCUIT-r" + doc.report.revision + "-k" + reviewK + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  });
}
function replayForm() {
  const m = panel("Check a simulation report");
  element(
    m,
    "p",
    "Select a CIRCUIT JSON certificate. The server checks its checksum and recalculates the optimal review set, allocations and balances. A checksum alone cannot prove authorship.",
  );
  const input = element(m, "input", "");
  input.type = "file";
  input.accept = ".json";
  input.ariaLabel = "Simulation report";
  const status = element(m, "p", "", "rdInfo");
  status.role = "status";
  input.onchange = async () => {
    const f = input.files[0];
    if (!f) return;
    try {
      input.disabled = true;
      status.textContent = "Checking…";
      if (f.size > 16384) throw Error("Choose a CIRCUIT report under 16 KB.");
      const r = await request({
        action: "replay",
        document: JSON.parse(await f.text()),
      });
      status.textContent =
        "Reproduced " +
        fmt(r.total) +
        ". " +
        (r.current
          ? "Current revision confirmed."
          : r.recorded
            ? "Historical or pending revision. Do not use as current."
            : "No matching revision in this guest workspace.");
    } catch (e) {
      status.textContent = "Verification failed. " + e.message;
    } finally {
      input.disabled = false;
    }
  };
  control(m, "Back to round", () => roundView());
}
function evidenceView() {
  perform(async () => {
    const { checks, reference } = await request({ action: "evidence" });
    const m = panel("Validation & evidence");
    const total = checks.flat();
    element(
      m,
      "h3",
      total.filter((c) => c.pass).length +
        " of " +
        total.length +
        " checks passed on this server",
    );
    element(
      m,
      "p",
      "These four synthetic networks are recalculated now. Each cell shows the computed gross offset with that review limit.",
    );
    rdTable(
      m,
      ["Case", "0", "1", "2", "3"],
      checks.map((row, i) => [
        cases[i][0],
        ...row.map(
          (c) =>
            fmt(c.actual) + (c.pass ? " ✓" : " × expected " + fmt(c.expected)),
        ),
      ]),
    );
    element(m, "h3", "Reference tests · 17 December 2026");
    element(
      m,
      "p",
      "The independent test suite checked 1,000 small random graphs against exhaustive enumeration. The historical-data run scanned " +
        reference.records.toLocaleString("en-US") +
        " invoices and tested " +
        reference.tested +
        " selected networks. Dispute flags were simulated. These counts describe prior calculation tests, not actual business savings.",
    );
    const totals = ["2", "3", "overlapping"].map((key) =>
      Object.values(reference.years).reduce((s, y) => s + y.cycles[key], 0),
    );
    rdTable(m, ["Reciprocal", "Triangle", "Overlapping"], [totals]);
    element(
      m,
      "p",
      "Source · Peplluis Esteva de la Rosa, Atomic Common-Day Invoice Clearing, Mendeley Data V1 (CC BY 4.0). Only aggregate counts are shown. Reproduce using npm test and scripts/real_data.py in the repository.",
    );
    const a = element(m, "a", "View source dataset ↗");
    a.href = "https://doi.org/" + reference.source;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    control(m, "Recheck live examples", evidenceView);
  });
}
