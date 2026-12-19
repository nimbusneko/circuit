# CIRCUIT

**Which disputed invoice could unlock the most offsets across a trading network?**

CIRCUIT is a portfolio project for exploring that question under a limited review budget. A smaller invoice can enable a larger offset, and two disputes that achieve nothing individually can close a loop together.

![CIRCUIT showing the shared capacity network and invoice allocations](docs/overview.png)

[Landing page](docs/home.png) · [Mobile workspace](docs/mobile.png) · [Validation report](docs/VALIDATION.md) · [CSV example](public/example.csv)

## MongoDB submission

[Build Lab prompt and demo guide](docs/BUILD_LAB.md) · [Revised plan](docs/round.png) · [Mobile round](docs/roundmobile.png)

In Overview choose **Open monthly clearing round** and **Start with this network**. Set two reviews and download the JSON certificate. Flag the ₹5,000 AB credit note. Accept it and compare the new ₹3,65,000 result with ₹3,80,000. Use **Check a report** to replay the first file.

Each guest has one active round, separate from workspace edits and saved scenarios. Starting another round replaces its history after confirmation. Each decision stores a new snapshot. The latest 12 revisions are retained for up to 30 days after the last write. Version tokens reject conflicting changes and exports. A pending note blocks new certificates. Replay checks the SHA-256 checksum and recomputes the plan. A match with stored history is checked separately. This cannot authenticate a supplier or prove legal consent.

MongoDB computes firm exposures with $facet, $unwind and $group and identifies eligible loop edges with $graphLookup. Temporary clearing_edges rows are scoped by guest, unique calculation run and budget with a one-hour TTL. An independent traversal checks the results. File mode uses the local traversal only. The hosted round requires MONGODB_URI.

## Run locally

Install Node.js 24 with npm. In the extracted project directory open PowerShell.

```powershell
npm ci
npm test
npm start
```

Visit [http://127.0.0.1:3000](http://127.0.0.1:3000). Use the server because the UI loads its calculations from the API. No API key or database is needed for this first run. Local saves go to the ignored .data folder. Use only synthetic examples.

To run with MongoDB, copy .env.example to .env, set MONGODB_URI and MONGODB_DB in that local file, then run:

```powershell
node --env-file=.env local.js
```

A local MongoDB instance can use mongodb://127.0.0.1:27017. Use a dedicated database and a database user permitted to read and write guest_scenarios and clearing_edges and create their indexes. Never put the URI in public files, screenshots or commits.

## A one-minute demo

1. Resolve CA on the landing page. Three equal invoices offset ₹3 lakh in total. No company changes its net position.
2. Open the workspace. With a one-review budget, DA (₹80,000) enables ₹3,20,000. CA (₹1 lakh) enables ₹3,00,000. Choose each alternative to see the allocation change.
3. Set the limit to two. At ₹3,80,000, the optimum is lower than the sum of both individual results because the two loops share capacity.
4. Click Verification. Inspect the unchanged company balances. In Invoices, open DA, edit the amount to ₹50,000, and recalculate. The best two-review plan now offsets ₹3,50,000.
5. Save, refresh and reopen the snapshot under Scenarios. Export an allocation CSV. Use Review Budget to see the optimal plan change as the budget increases from two to three.

## Import a network

Choose Invoices → Import CSV. Paste plain comma-separated data or choose a file. The UI displays fictional aliases for A through H. Enter each directed pair once. Rows are outstanding amounts in INR, with a maximum of two decimal places, no currency symbols or digit grouping. The import format differs from the allocation report exported by the ledger.

```csv
debtor,creditor,amount,disputed
A,B,100000,no
B,C,100000,no
C,A,100000,yes
```

Limits are 8 businesses, 16 directed pairs, 8 disputes, 3 reviews, ₹99,99,999.99 per UI invoice and 16 KB per uploaded CSV. Parallel invoices must be consolidated only when they share eligibility. Keep records separate outside this tool if they have different conditions. For dense networks, inspect the ledger for precise values.

## How it works

- The browser loads sample plans from a Node.js function. Edits and imports request fresh server calculations. Budget switches select among already computed plans. Saves trigger server recomputation so the browser cannot set a fabricated total.
- The solver uses integer minor units and exact minimum-cost circulation. Every forward residual unit costs −1, every reverse unit +1. Bellman–Ford identifies improving cycles. After augmentation stops, a separate Floyd–Warshall check looks for remaining negative cycles. Capacity and balance checks must also pass.
- Each feasible review set is scored independently. The empty set is included. The solver prefers fewer reviews on equal totals, then alphabetical IDs. Eight disputes and up to three reviews imply 93 sets at most. A separate all-eligible result is outside that budget. The solver fails closed at its iteration ceiling.
- MongoDB stores guest snapshots in one bounded document per hashed guest token, with an atomic push, latest 25 entries, and a TTL index expiring the document 30 days after the latest save. Expired records may remain until cleanup. The browser holds an HttpOnly guest cookie. Anyone using that browser profile can open the same library. Removing the cookie loses access. Preferences can clear the guest library. Local file mode ignores expired entries but leaves files until deleted.
- This is a conditional simulation assuming successful reviews, equal review effort, partial offsets, a single currency, and agreement among firms. It neither settles invoices nor estimates cash savings. Keep actual commercial records out of a public instance.

## HTTP interface

| Request | Effect |
| --- | --- |
| GET /api/circuit | Initialise guest cookie and return storage mode, seed networks and saved snapshots |
| POST /api/circuit, action solve | Validate invoices and return ranked plans, allocations, balance checks and the all-eligible result |
| POST /api/circuit, action save | Recalculate and persist the selected snapshot with a guest cookie |
| POST /api/circuit, action current or begin | Inspect the active round or begin a new copy |
| POST /api/circuit, action flag or decide | Record a partial credit or accept or reject the pending evidence |
| POST /api/circuit, action report or replay | Export a current certificate or check a supplied document |
| POST /api/circuit, action evidence | Recompute 16 checks and return published-data benchmark aggregates |
| POST /api/circuit, action clear | Remove the guest library and round |

For example, send this JSON to the solve endpoint with Content-Type application/json. The two-letter ID is debtor then creditor. v is integer paise or euro cents and d is a dispute flag. Currency is a unit label, with no currency conversion.

```json
{"action":"solve","currency":"INR","invoices":[{"id":"AB","v":10000,"d":false},{"id":"BA","v":9000,"d":true}]}
```

To save, use action save with invoices, idx (0–4 for the supplied layouts or 5 for imported INR data), k (0–3) and ids (the chosen disputed pairs). Sessions are anonymous. Keep real data out of this application. Add managed authentication, abuse protection, monitoring and formal data retention controls before considering use with customers.

## Optional Vercel deployment

1. Import the repository. Set the project root to the folder containing vercel.json, public and api. Use the Other preset, Node 24, npm run build and public output. Keep api/circuit.js at the root under api. The build script checks syntax. The frontend is static and the API runs separately.
2. For persistent saves, configure MONGODB_URI and MONGODB_DB in Vercel environment variables and redeploy. Use an Atlas database user scoped to this database. Configure Atlas network access for the deployment's egress network. Prefer fixed egress with an allowlist. Use separate databases for previews and production. With VERCEL set and no URI, the hosted preview calculates plans but cannot save them or run clearing rounds. Do not set DATA_DIR on Vercel. See [Vercel functions](https://vercel.com/docs/functions/runtimes/node-js) and [Atlas network access](https://www.mongodb.com/docs/atlas/security/ip-access-list/).
3. Check /api/circuit in a private window. Expect mode mongodb when configured. Test a save, reload and second private browser profile to confirm isolation. If the endpoint returns 503, check database network access, credentials and index permissions. Do not post credentials to an issue.

## Repository map

- public/ — the supplied CIRCUIT design, split into HTML, CSS and browser logic, with an added editor and import flow.
- api/circuit.js — Vercel handler shared with the local server.
- lib/engine.js — deterministic solver and validation adapted from the supplied reference.
- lib/round.js — revision handling, MongoDB graph analysis and certificate replay.
- lib/store.js — MongoDB and local persistence.
- scripts/ and test/ — browser smoke, public dataset validation, HTTP and mathematical tests.
- docs/ — screenshots and test scope.

The original icon and typeface notices remain in public/index.html. The source archive contains no private credentials or raw research invoices.
