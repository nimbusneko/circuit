const { round } = require("../lib/round");
const { createHash, randomBytes } = require("node:crypto");
const { seeds, compute, check, snapshot } = require("../lib/engine");
const { mode, scenarios } = require("../lib/store");
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const send = (code, v) => {
    res.statusCode = code;
    res.end(JSON.stringify(v));
  };
  try {
    const sid = req.headers.cookie?.match(
      /(?:^|; *)circuit_sid=([a-f0-9]{64})(?:;|$)/,
    )?.[1];
    const token = sid || randomBytes(32).toString("hex");
    const owner = createHash("sha256").update(token).digest("hex");
    const cookie = () =>
      res.setHeader(
        "Set-Cookie",
        "circuit_sid=" +
          token +
          "; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000" +
          (process.env.VERCEL || req.socket?.encrypted ? "; Secure" : ""),
      );
    if (req.method === "GET") {
      cookie();
      const saved = await scenarios(owner, "list");
      return send(200, { mode, seeds, saved });
    }
    if (req.method !== "POST") return send(405, { error: "Use GET or POST." });
    if (
      req.headers["sec-fetch-site"] === "cross-site" ||
      (req.headers.origin &&
        new URL(req.headers.origin).host !== req.headers.host)
    )
      return send(403, { error: "Use the same origin." });
    if (req.headers["content-type"]?.split(";")[0] !== "application/json")
      return send(415, { error: "Expected JSON." });
    let body = req.body;
    if (body === undefined) {
      body = "";
      for await (const part of req) {
        body += part;
        if (body.length > 16384)
          return send(413, { error: "Request too large." });
      }
    }
    if (JSON.stringify(body).length > 16384)
      return send(413, { error: "Request too large." });
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch {
        return send(400, { error: "Malformed JSON." });
      }
    }
    if (
      body &&
      [
        "begin",
        "current",
        "flag",
        "decide",
        "report",
        "replay",
        "evidence",
      ].includes(body.action)
    ) {
      if (!sid) return send(401, { error: "Load the workspace first." });
      const result = await round(owner, body);
      cookie();
      return send(200, result);
    }
    check(body && ["solve", "save", "clear"].includes(body.action));
    if (body.action === "solve") {
      const currency = body.currency ?? "INR";
      check(["INR", "EUR"].includes(currency));
      return send(200, { currency, ...compute(body.invoices) });
    }
    if (!sid)
      return send(401, { error: "Reload to initialise a guest session." });
    const item =
      body.action === "save"
        ? { ...snapshot(body), created: new Date().toISOString() }
        : null;
    if (body.action === "clear")
      await require("../lib/store").roundStore.clearRound(owner);
    const saved = await scenarios(owner, body.action, item);
    cookie();
    send(200, { saved });
  } catch (e) {
    if (e.status === 409 || e.status === 422 || e.status === 503)
      return send(e.status, { error: e.message });
    console.error("CIRCUIT request failed", e.name);
    send(503, {
      error: "Service unavailable. Check database access and retry.",
    });
  }
};
