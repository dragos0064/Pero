---
task: app-foundation
artifact: critique
round: 1
plan_version: 1
verdict: changes-requested   # approved | changes-requested
---

# Plan critique: app-foundation, round 1

Written in the same agent session as the plan, at the user's choice, so this review is less independent than the workflow intends.

## Checklist

| Check | Result | Notes |
| --- | --- | --- |
| Every requirement in `scope.md` is covered | pass | R1–R5 by tests and checks, R6–R7 by checks, R8 by running the scripts |
| One logical increment; existing behavior keeps working | pass | no code exists yet |
| Within the increment budget (files, lines, dependencies) | pass | own estimate: 80–90 lines, 8 files without tests and lock file; 3 runtime dependencies accepted in the scope |
| Testable: essential tests mapped to requirements, commands given | fail | the manual checks for R1 and R6 do not work as written (C2) |
| Concise: under about 200 lines, snippets only for critical parts | pass | 202 lines; see S3 |
| Follows `docs/standards/` (rule IDs) | fail | `errorHandler` departs from `API-6` (C1) |
| Consistent with `docs/ARCHITECTURE.md` | pass | stateless API in `api/`, D8 |
| No over-engineering | pass | small excess in S1 and S2 |
| Placeholders recorded, with what removes them | pass | none needed |
| Snippets correct and secure | fail | C1; no internal message or stack trace leaks |
| Risks identified | pass | versions confirmed on npm: helmet 9 has a CommonJS build, ESLint 9.39.5 accepts Node 22.12 |

## Required changes

| ID | Plan section | Problem | Required change |
| --- | --- | --- | --- |
| C1 | Step 3 | `API-6` answers with `error.status` when it is set. The snippet turns every status from 500 up into 500, so an error with status 503 is reported as 500. The text also says "one change" to `API-6`, but there are several. | Use `res.status(status)` in the 5xx branch and keep the generic message. List every remaining difference from `API-6` with its reason, or remove it. |
| C2 | Tests, "Checks without a test" | (a) `$env:PORT=4000` stays set in the shell, so the "default port" check starts on 4000, not 3000. (b) `npm start` occupies the terminal, so the `curl` after it never runs. (c) In Windows PowerShell 5.1 `curl` is an alias of `Invoke-WebRequest` and does not print the plain body. (d) `npm run dev` exits with code 9 when `api/.env` is missing, and the R6 check does not create it. | Run `Remove-Item Env:PORT` before the default port check, say that requests go in a second terminal, use `curl.exe`, and copy `api/.env.example` to `api/.env` before the R6 check. |

## Suggestions

- S1: Drop `error.statusCode` and the `error.expose` branch: http-errors and body-parser set `status`, and `API-6` sends `error.message` for 4xx. Fewer lines to explain at the interview.
- S2: T2 (invalid `PORT`) is not in the scope and protects neither security nor data (`TEST-3`); it can go. The check in `loadConfig` can stay.
- S3: The `server.js` snippet is trivial; one sentence is enough.
- S4: Start `errorHandler` with `if (res.headersSent) return next(error);`, as the Express documentation recommends. It also uses `next`, so the `eslint-disable` comment is no longer needed.
- S5: The roadmap item still names CORS, which the scope excludes; task-doc-updates should correct it.

## Decision

changes-requested: run task-planning again to resolve C1 and C2.
