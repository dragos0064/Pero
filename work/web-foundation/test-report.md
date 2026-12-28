---
task: web-foundation
artifact: test-report
round: 1
tested_commit: 1ff4d27
verdict: pass            # pass | fail
---

# Test report: web-foundation, round 1

## Environment

- Node.js 22.24.0, npm 10.9.9, Windows 11, built-in browser of the Claude app (Chromium); no external services
- The tests ran in the session that wrote the code, at the user's choice

## Automated tests

- Clean install (`npm ci` in both apps), then the test commands: web 7 passed, API 6 passed; 0 failed, 0 skipped
- Build succeeds; lint reports nothing in both apps

| Plan test | Exists | Result |
| --- | --- | --- |
| T1 | yes | pass |
| T2 | yes | pass |
| T3 | yes, with status 502 instead of 500 (critique S2) | pass |
| T4 | yes | pass |
| T5 | yes | pass |
| T6 | yes | pass |
| T7 | yes | pass |

## Acceptance criteria

| Requirement | Verified by | Result |
| --- | --- | --- |
| R1 | clean install, build, tests, lint | pass |
| R2 | T4, E1 | pass |
| R3 | T4, E1 | pass |
| R4 | T4, E1, E4 | pass |
| R5 | T5, E5 | pass |
| R6 | E2, E3 | pass |
| R7 | T1, T2, T3 | pass |
| R8 | T6, T7, E6, E7 | pass |

## Exploratory checks

| ID | Action | Expected | Actual | Result |
| --- | --- | --- | --- | --- |
| E1 | Click all seven links | seven pages, one title each, one active link, no full reload | as expected; a marker set on `window` survived every click | pass |
| E2 | Width 360 px, on all seven pages | bar at the bottom, targets of at least 44 px, no horizontal scroll | bar fixed at the bottom, 56 px high; header links 44 px high, at least 46 px wide; content 360 px wide | pass |
| E3 | Width 1024 px | all links in the header, no horizontal scroll | as expected | pass |
| E4 | Open `/lines` directly | "Linii" and "În curând" | as expected | pass |
| E5 | Open `/nope`, follow the link home, then go back | not-found page, home page, not-found page | as expected | pass |
| E6 | Open `/` with the API running | "Conectat la server" | as expected | pass |
| E7 | Stop the API, reload `/` | "Serverul nu răspunde" | as expected; the proxy answers 502 | pass |
| E8 | The three requests of `api/requests.http` | 200, 404, 400 | 200, 404, 400 | pass |

Not checked: a real phone, screen readers, browsers other than Chromium. No acceptance criterion asks for them.

## Failures

| ID | Description | Steps to reproduce | Severity |
| --- | --- | --- | --- |
| None | | | |

## Known issues to record

| Description | Severity |
| --- | --- |
| The development proxy always uses port 3000. With another `PORT` in `api/.env`, the web app shows "Serverul nu răspunde" until `web/vite.config.js` is changed too (seen in the code, not run) | low |

## Decision

Pass: continue with task-gitops.
