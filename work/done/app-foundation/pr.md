---
task: app-foundation
artifact: pr
branch: app-foundation
base: main
updated_commit: none     # HEAD after updating the branch from the base branch, if it was updated
pr: not created          # the pull request's address, once created
---

# feat(api): add the Express API foundation

## Summary

The repository gets a runnable REST API in `api/`. It starts with one command, logs every request, answers a health check and returns errors as JSON, with lint and tests ready for the next tasks.

## Changes

- Express 5 app built by `createApp()`, separate from the entry point that listens (`api/src/app.js`, `api/src/server.js`)
- Configuration from environment variables, with a check of `PORT` (`api/src/config.js`, `api/.env.example`)
- `GET /api/health`, a 404 answer for unknown routes and one error handler that hides internal details (`api/src/errors.js`)
- Security headers with helmet, one log line per request with morgan
- npm scripts `start`, `dev`, `test` and `lint`, ESLint configuration, 6 tests, manual requests in `api/requests.http`

## How to test

```bash
npm --prefix api ci
npm --prefix api test
npm --prefix api run lint
```

Then `npm --prefix api start` and, in a second terminal (PowerShell):

- `curl.exe http://localhost:3000/api/health` answers 200 with `{"status":"ok"}`
- `curl.exe http://localhost:3000/api/nope` answers 404 with an `error` field
- the first terminal shows one line per request

For `npm --prefix api run dev`, copy `api/.env.example` to `api/.env` first.

## Quality gates

The gates were run in the same agent session that wrote the plan and the code.

| Gate | Task file | Result |
| --- | --- | --- |
| Plan critique | `critique.md`, round 2 | approved |
| Code review | `review.md`, round 1 | approved |
| Tests | `test-report.md`, round 1 | pass |

## Tech debt

- TD-app-foundation-1: ESLint 9 is no longer supported; ESLint 10 needs Node.js 22.13 or later
- F1 of the review: `PORT=0` is accepted and starts the API on a random port

## Follow-ups

- None

🤖 Generated with [Claude Code](https://claude.com/claude-code)
