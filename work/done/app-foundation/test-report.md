---
task: app-foundation
artifact: test-report
round: 1
tested_commit: 429f363
verdict: pass            # pass | fail
---

# Test report: app-foundation, round 1

Done in the same agent session that wrote the code, at the user's choice.

## Environment

- Node.js 22.12.0, npm 10.9.0, Windows 11, no storage or external services

## Automated tests

- Clean install and test command: 6 passed, 0 failed, 0 skipped; lint: no problems

| Plan test | Exists | Result |
| --- | --- | --- |
| T1 | yes | pass |
| T2 | yes | pass |
| T3 | yes | pass |
| T4 | yes | pass |
| T5 | yes | pass |
| T6 | yes | pass |

## Acceptance criteria

| Requirement | Verified by | Result |
| --- | --- | --- |
| R1 | T1, E1, E2 | pass |
| R2 | T2, E1 | pass |
| R3 | T3, E3 | pass |
| R4 | T4, T5, E4 | pass |
| R5 | T6, E5 | pass |
| R6 | E6, E7 | pass |
| R7 | E8 | pass |
| R8 | test and lint commands, E1, E7 | pass |

## Exploratory checks

E1, E3 and E4 are the three requests of `api/requests.http`, sent with curl.

| ID | Action | Expected | Actual | Result |
| --- | --- | --- | --- | --- |
| E1 | `npm start` with `PORT=4000`, `GET /api/health` on 4000 | 200, `{"status":"ok"}` | as expected | pass |
| E2 | `npm start` without `PORT`, `GET /api/health` on 3000 | 200 | as expected | pass |
| E3 | `GET /api/nope` | 404, `Route GET /api/nope does not exist` | as expected | pass |
| E4 | `POST /api/health` with body `{bad` | 400 with an `error` field | 400, message of the JSON parser | pass |
| E5 | headers of a 200 and a 404 response | `nosniff`, no `X-Powered-By` | as expected | pass |
| E6 | start with `NODE_ENV=test`, one request | no request log | only the start message | pass |
| E7 | `npm run dev` with `api/.env`, one request, save `src/app.js`, one request | log line with method, path, status, duration; automatic restart | `GET /api/health 200 5.017 ms - 15`; restarted, second request 200 | pass |
| E8 | `git check-ignore api/.env`; content of `api/.env.example` | ignored; `PORT` and `NODE_ENV` listed | as expected | pass |
| E9 | `npm start` with `PORT=abc` | stops with a clear message | `PORT must be an integer between 0 and 65535, got "abc"` | pass |
| E10 | `npm run dev` without `api/.env` | does not start | `.env: not found` | pass |

## Failures

| ID | Description | Steps to reproduce | Severity |
| --- | --- | --- | --- |
| None | | | |

## Known issues to record

| Description | Severity |
| --- | --- |
| None | |

## Decision

pass: continue with task-gitops. README must say that `npm run dev` needs `api/.env`, copied from `api/.env.example` (E10).
