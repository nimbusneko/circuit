const http = require("node:http"),
  fs = require("node:fs");
const api = require("./api/circuit");
const app = http.createServer((req, res) => {
  for (const h of require("./vercel.json").headers[0].headers)
    res.setHeader(h.key, h.value);
  const route = req.url.split("?")[0];
  if (route === "/api/circuit") return api(req, res);
  const files = {
    "/example.csv": "example.csv",
    "/": "index.html",
    "/index.html": "index.html",
    "/app.js": "app.js",
    "/round.js": "round.js",
    "/styles.css": "styles.css",
  };
  if (!Object.hasOwn(files, route)) {
    res.writeHead(404);
    return res.end("Not found");
  }
  res.setHeader(
    "Content-Type",
    ({
      "/example.csv": "text/csv",
      "/styles.css": "text/css",
      "/app.js": "text/javascript",
      "/round.js": "text/javascript",
    }[route] || "text/html") + "; charset=utf-8",
  );
  res.end(fs.readFileSync(__dirname + "/public/" + files[route]));
});
if (require.main === module)
  app.listen(process.env.PORT || 3000, "127.0.0.1", () =>
    console.log("CIRCUIT http://127.0.0.1:" + (process.env.PORT || 3000)),
  );
module.exports = app;
