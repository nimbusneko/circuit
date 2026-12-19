# Verification record

Local run on 17 December 2026. Node 24.24.0, MongoDB Community 7.0.24, Chromium 158 and Playwright. The hosted Vercel and Atlas environments have not been exercised.

| Check | Observed |
| --- | --- |
| Clean lockfile install and syntax build | Passed |
| Node tests, local file mode | 10 passed |
| Node tests, MongoDB mode | 10 passed |
| Benchmark cases | 4 networks × 4 budgets passed |
| Independent exhaustive oracle | 1,000 of 1,000 seeded small networks agreed |
| Chromium smoke | Desktop 1366 × 900 and mobile viewport 390 × 844 passed |
| Real invoice subsets sent to the HTTP API | 469 of 469 passed |

Both prompts are parsed during testing. The four networks, all 16 expected offsets and the revised AB example match the reference solver. The hosted generator has not been tested.

The HTTP suite checks concurrent writes, stale export, accept and reject paths, replay and tampering. Browser checks also cover a downloaded historical report, the revised round on mobile and live verification.

The two Node runs repeat the same suite with different storage. Browser checks cover the landing demo, all seven workspace destinations, plan selection, editing, save, reload, reopen, CSV download, duplicate rejection, import, mobile navigation, guest deletion and four case links. Mobile uses viewport emulation. No Safari, device hardware, cloud deployment or load test is claimed.

## Reproduction

Run npm ci and npm test from the project root. For the optional browser suite, start npm start in one terminal, then in another:

```powershell
npx playwright install chromium
npm run test:browser
```

For MongoDB tests use a dedicated disposable database. Set MONGODB_URI and MONGODB_DB in the process environment or run node --env-file=.env --test --test-force-exit test/*.test.js. The included GitHub Actions workflow starts its own MongoDB service. Running the workflow on GitHub requires pushing the repository.

## Published invoice data

Peplluis Esteva de la Rosa, *Atomic Common-Day Invoice Clearing: Pseudonymized Invoice Records and Reproducibility Data, 2012–2023*, Mendeley Data V1, 2026. [DOI](https://doi.org/10.17632/28rbmvwsm9.1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The year-level file real-results.json contains derived counts and aggregate face amounts. No source invoice rows are redistributed.

Download the full V1 archive from [Mendeley Data](https://data.mendeley.com/datasets/28rbmvwsm9/1). Keep it outside the repository. With the local app running on port 3000 and Python 3.11+ installed, run the following from the repository root, adjusting the path.

```powershell
python scripts/real_data.py ..\dataset.zip
```

The script reads 749,952 invoices from the 2012–2023 annual inputs. The 2024 bridge is excluded. It chooses up to 25 examples per year per shape in deterministic ID order, reserving used invoice IDs so selections are disjoint. Issue-to-due windows must overlap. It preserves integer euro cents, maps firms to letters, removes other identifying fields and artificially blocks selected edges. All requests go to localhost. Each selected network tests two or four eligibility combinations.

| Shape | Networks | Independent expected value |
| --- | ---: | --- |
| Reciprocal pair | 212 | Twice the smaller amount once the loop closes |
| Triangle | 132 | Three times the smallest amount once the loop closes |
| Shared two- and three-firm loops | 125 | Allocate the shared edge to the longer loop first, then use remaining capacity for the shorter one |

For the overlapping case let v, w, y, z be AB, BA, BC and CA. When both BA and CA become eligible, let L = min(v, y, z). The expected total is 3L + 2 min(w, v − L). The script also checks neither, BA only and CA only. For every subset it requires the API's verification flag.

The sample deliberately selects loops. It cannot estimate how common they are or how much a typical business would save. Dates imply possible overlap only. Actual unpaid status, disputes, legal eligibility and settlement outcomes were not observed. The exercise tests calculation correctness on selected networks, not a single optimization over the full dataset or replication of the original study.
