---
task: app-foundation
artifact: scope
version: 1
status: confirmed        # draft | confirmed (only after the user confirms)
branch: app-foundation
roadmap_item: app-foundation
---

# Scope: Express API foundation

## Goal

The repository gets a runnable API in `api/`: it starts with one command, logs every request, answers a health check and returns JSON errors, with lint and tests ready for the next tasks.

## Requirements

| ID | Requirement | Acceptance criterion |
| --- | --- | --- |
| R1 | `createApp()` builds the Express 5 app without listening; `server.js` reads the configuration and listens (`API-7`) | Given `PORT=4000`, when `npm start` runs, then the API listens on 4000; without `PORT` it listens on 3000. |
| R2 | Health check `GET /api/health` | When it is called, then the API answers 200 with `{ "status": "ok" }`. |
| R3 | Unknown routes answer 404 in the error format (`API-4`, `API-6`) | When `GET /api/nope` is called, then the answer is 404 with `{ "error": "Route GET /api/nope does not exist" }`. |
| R4 | One error handler: invalid JSON gives 400, unexpected errors give 500 without the stack trace | Given a body `{bad`, when it is posted with `Content-Type: application/json`, then the answer is 400 with an `error` field; a thrown error gives 500 with `{ "error": "Internal server error" }`. |
| R5 | Security headers with `helmet()` on every response (`SEC-7`) | When any route is called, then the response has `X-Content-Type-Options: nosniff` and no `X-Powered-By`. |
| R6 | Request logging with morgan, one line per request; off when `NODE_ENV=test` | When the dev server handles a request, then the terminal shows method, path, status and duration. |
| R7 | Configuration from environment variables; `api/.env.example` lists them; `.env` stays ignored | `api/.env.example` exists with `PORT` and `NODE_ENV`; `git check-ignore api/.env` succeeds. |
| R8 | npm scripts `start`, `dev` (`node --watch --env-file=.env`), `test` (`node --test`), `lint` (ESLint flat config) | `npm --prefix api test` passes and `npm --prefix api run lint` reports nothing. |

## Out of scope

- Firestore, authentication, resource routes (later roadmap items).
- CORS: in development the Vite proxy makes it unnecessary (`SEC-8`); the allowed origin is set in `deployment`.
- Rate limiting: added with `POST /api/validations` in `validation-api`.
- The web app (`web-foundation`).

## Options considered

| Option | Pros | Cons | Decision |
| --- | --- | --- | --- |
| Express 5 (5.2.x) | course stack, async errors reach the error handler | none relevant | chosen |
| morgan | two lines, readable text, from the course | no structured JSON | chosen (user) |
| pino-http | JSON logs, faster | needs pino-pretty to read, more to explain | rejected |
| `node --watch --env-file` | built into Node 22, no dependency | none relevant | chosen (user) |
| nodemon | familiar from tutorials | extra dependency, same result | rejected |
| ESLint 9 flat config with `@eslint/js` recommended | current default format, CommonJS config | none relevant | chosen |

Sources:

- https://expressjs.com/2025/03/31/v5-1-latest-release
- https://www.herodevs.com/blog-posts/express-3-is-eol-express-4-is-next-the-2026-support-reference
- https://npm-compare.com/bunyan,express-winston,morgan,morgan-body,pino-http,winston
- https://blog.openreplay.com/log-requests-nodejs-middleware/
- https://eslint.org/docs/v9.x/use/configure/migration-guide

## Constraints and assumptions

- Node.js 22.12 (installed), npm 10, CommonJS, all API routes under `/api` (the Vite proxy forwards that prefix).
- Tests use `node:test` and `fetch` against the app on a free port (`TEST-1`, `TEST-2`).

## Impact

- Code areas touched: new `api/` directory (`package.json`, `src/app.js`, `src/server.js`, `src/config.js`, `eslint.config.js`, `.env.example`, `test/app.test.js`).
- Blast radius: low; nothing exists yet.
- Increment budget: about 80 lines in 7 files, fits. Runtime dependencies: 3 (`express`, `helmet`, `morgan`) instead of 1, an exception for the foundation task, since the roadmap item names all three.

## Split and placeholders

Not needed.

## Follow-ups

- None

## Open questions

- None
