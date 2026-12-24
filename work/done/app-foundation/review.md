---
task: app-foundation
artifact: review
round: 1
plan_version: 2
reviewed_commit: aaec83d
verdict: approved   # approved | changes-requested
---

# Code review: app-foundation, round 1

Done in the same agent session that wrote the code, at the user's choice, so this review is less independent than the workflow intends.

## Reviewed

- `git diff main...aaec83d`: 17 files, +2634 / -0 lines, of which 2022 are the lock file, 409 task files and 203 code, tests and configuration
- build: none for the API; test: 6 passed, 0 failed; lint: no problems (after a clean `npm --prefix api ci`)

## Increments

| Increment | Commit | Plan step or finding | Notes |
| --- | --- | --- | --- |
| 1 | `86103c8` | 1. Package and dependencies, 6. Lint config | conforms; deviation justified |
| 2 | `11cb12c` | 2. Configuration | see F1 |
| 3 | `9e05e21` | 3. Error middlewares | conforms; see F2 |
| 4 | `13a9d31` | 4. App factory | conforms; middleware order correct |
| 5 | `16a416d` | 5. Entry point | conforms; deviation from critique round 2, S1, justified |
| 6 | `99142a4` | 7. `.env.example` and `requests.http` | conforms; no secret |

Step 8 (tests) is covered by increments 2 to 4.

Also tried against the running app: a body over 100 kB gives 413, an unknown charset 415, a badly encoded URL and a path with HTML give 404; all in the `API-4` format, with the security headers and no internal detail.

## Findings

| ID | Severity | Location | Finding | Rule | Required change |
| --- | --- | --- | --- | --- | --- |
| F1 | nit | `api/src/config.js:4` | `PORT=0` and a `PORT` of only spaces are accepted as 0. The system then picks a random port and the log shows `localhost:0`, which the plan wanted to avoid. | plan, step 2 | none now; when the file is next changed, accept only 1 to 65535 (tests call `listen(0)` themselves) |
| F2 | nit | `api/test/errors.test.js:19` | T5 replaces `console.error` but does not check that a server error is logged. | `API-6` | none; optional assertion on the number of calls |

## Previous findings

None (round 1).

## Tech debt

- Every placeholder has a `TODO(<id>)` and a row in `tech-debt.md`: yes; there are no placeholders, and TD-app-foundation-1 explains why it has no `TODO`
- Accepted as debt in this review: F1

## Decision

approved: continue with task-testing. `npm run dev` with its automatic restart (R6, R8) has not been run yet and must be checked there.
