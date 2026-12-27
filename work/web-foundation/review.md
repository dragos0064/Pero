---
task: web-foundation
artifact: review
round: 1
plan_version: 1
reviewed_commit: fbb6480    # HEAD when the review started
verdict: approved   # approved | changes-requested
---

# Code review: web-foundation, round 1

The review ran in the session that wrote the code, at the user's choice, so it is less independent than the workflow intends.

## Reviewed

- `git diff main...fbb6480`: 29 files, +4761 / -0 lines, of which 3818 are `package-lock.json`
- after a clean `npm --prefix web ci`: build: succeeds; test: 7 passed (web) and 6 passed (API), 0 failed; lint: no problems in both apps

## Increments

| Increment | Commit | Plan step or finding | Notes |
| --- | --- | --- | --- |
| 1 | `e0dbefb` | 1. Generate and trim the project | conforms; see F1 |
| 2 | `52b5fc3` | 2. API client and proxy | conforms; same code as in the plan |
| 3 | `4772db3` | 3. Routes and views | conforms; the new home page title is justified; see F2 |
| 4 | `6c460c1` | 4. Layout and styles | conforms; critique S1 and S3 applied |
| 5 | `8b8372d` | 5. Checks | justified deviation: the DevTools button covered two links on phones |

## Findings

| ID | Severity | Location | Finding | Rule | Required change |
| --- | --- | --- | --- | --- | --- |
| F1 | nit | `web/vitest.config.js:1` | Generated file with single quotes and no semicolons, unlike every other file in `web/`; the plan kept it unchanged | - | Use the project's style when the file is next edited |
| F2 | nit | `web/src/router/index.js:26` | No `scrollBehavior`: a link opened from the end of a long page keeps the scroll position. No effect yet, every page is short | - | Add `scrollBehavior` with the first long page (`read-lines-fares`) |

No security finding: no secret in the diff, no `v-html`, the browser calls only `/api` (`SEC-8`, `SEC-11`).

## Previous findings

None (round 1).

## Tech debt

- Every placeholder has a `TODO(<id>)` and a row in `tech-debt.md`: yes (TD-web-foundation-1 to 5; TD-web-foundation-6 is a limitation in a JSON file, which has no comments)
- Accepted as debt in this review: F1, F2

## Decision

Approved: continue with task-testing.
