---
task: app-foundation
artifact: plan
version: 2               # +1 for every revision
scope_version: 1
answers_critique_round: 1   # the critique round this version answers; 0 for the first version
---

# Plan: Express API foundation

## Summary

Create the `api/` app: a `createApp()` factory (Express 5, helmet, morgan, JSON body parsing, `GET /api/health`, 404 and error handlers) and a separate `server.js` that reads the configuration and listens (`API-7`). Add the npm scripts, an ESLint 9 flat config, `.env.example`, a manual request file and `node:test` tests. No Firestore, auth or resource routes.

## Context

- `work/app-foundation/scope.md`: R1–R8; dependencies `express`, `helmet`, `morgan` (accepted exception to the one-dependency budget).
- `docs/standards/api.md`: `API-4` error shape, `API-6` 404 + error handler snippet, `API-7` app separate from the server.
- `docs/standards/javascript.md`: `JS-6` CommonJS with `node:` prefix, `JS-10` lint rules `eqeqeq`, `prefer-const`, `no-var`.
- `docs/standards/testing.md`: `TEST-1` `node:test` in `api/test/*.test.js`, `TEST-2` free-port pattern, `TEST-8` manual requests kept in `api/requests.http`.
- `docs/standards/security.md`: `SEC-6` secrets from env, `SEC-7` helmet.
- `.gitignore` (root): already ignores `.env`, `.env.*`, keeps `!.env.example`, ignores `node_modules/`. No change needed.
- Node is 22.12.0 locally. ESLint 10 requires `^22.13.0`, so ESLint 9 (as the scope says) is the right line.
- No code exists yet; nothing to reuse.

## Files

| # | File | Action | Purpose |
| --- | --- | --- | --- |
| 1 | `api/package.json` | create | metadata, `"type": "commonjs"`, `engines.node >=22.12`, scripts, dependencies |
| 2 | `api/package-lock.json` | create (generated) | locked versions for `npm ci` (`GIT-4`) |
| 3 | `api/src/config.js` | create | `loadConfig(env)`: pure function, env → `{ port, nodeEnv }` |
| 4 | `api/src/errors.js` | create | `notFound` and `errorHandler` middlewares (`API-4`, `API-6`) |
| 5 | `api/src/app.js` | create | `createApp(config)`: middleware order, health route, handlers |
| 6 | `api/src/server.js` | create | entry point: `loadConfig(process.env)`, `createApp`, `listen` |
| 7 | `api/eslint.config.js` | create | flat config, `@eslint/js` recommended + `JS-10` rules, Node globals |
| 8 | `api/.env.example` | create | `PORT=3000`, `NODE_ENV=development` (R7) |
| 9 | `api/requests.http` | create | manual requests: health, unknown route, invalid JSON (`TEST-8`) |
| 10 | `api/test/app.test.js` | create | HTTP tests on a free port (`TEST-2`) |
| 11 | `api/test/errors.test.js` | create | unit test of `errorHandler` for an unexpected error |
| 12 | `api/test/config.test.js` | create | unit test of `loadConfig` |

## Steps

### Step 1. Package and dependencies

In `api/`: `npm init -y`, then set `"name": "pero-api"`, `"private": true`, `"main": "src/server.js"`, `"type": "commonjs"`, `"engines": { "node": ">=22.12" }`. Install:

- `npm install express@^5.3.0 helmet@^9.0.0 morgan@^1.12.1`
- `npm install -D eslint@^9.39.5 @eslint/js@^9.39.5 globals@^17.15.0`

Scripts (R8):

```json
"scripts": {
  "start": "node src/server.js",
  "dev": "node --watch --env-file=.env src/server.js",
  "test": "node --test",
  "lint": "eslint ."
}
```

`start` has no `--env-file`: in production the platform sets the variables, and a missing `.env` would make Node exit. `dev` needs `api/.env`; the developer copies it from `.env.example` (documented by task-doc-updates in `README.md`). `node --test` with no argument finds `test/**/*.test.js`.

### Step 2. Configuration (`src/config.js`)

Pure function (`JS-8`), so it can be tested without touching `process.env`. Invalid `PORT` fails fast at startup instead of listening on a random port.

```javascript
const DEFAULT_PORT = 3000;

function loadConfig(env) {
  const port = env.PORT === undefined || env.PORT === "" ? DEFAULT_PORT : Number(env.PORT);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error(`PORT must be an integer between 0 and 65535, got "${env.PORT}"`);
  }
  return { port, nodeEnv: env.NODE_ENV ?? "development" };
}

module.exports = { loadConfig };
```

### Step 3. Error middlewares (`src/errors.js`)

`notFound` exactly as in `API-6` (R3). `errorHandler` is the `API-6` handler with one addition, the first line: when a response has already started, its status can no longer change, so the error goes to Express, which closes the connection.

```javascript
function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);
  res.status(status).json({ error: status >= 500 ? "Internal server error" : error.message });
}
```

Invalid JSON needs no special case: body-parser sets `status: 400`, and its message describes only the body the client sent. Export `{ notFound, errorHandler }`.

### Step 4. App factory (`src/app.js`)

`createApp(config)` returns the app; it never calls `listen` (`API-7`). Order matters:

1. `app.use(helmet())` first, so every response, errors included, gets the headers and loses `X-Powered-By` (R5, `SEC-7`).
2. `if (config.nodeEnv !== "test") app.use(morgan("dev"))` (R6). `"dev"` prints method, path, status and duration in one line.
3. `app.use(express.json())` (default 100 kB limit).
4. `app.get("/api/health", (req, res) => res.json({ status: "ok" }))` (R2). Kept inline; a router file comes with the first resource task.
5. `app.use(notFound)`, then `app.use(errorHandler)` (R3, R4).

Export `{ createApp }`.

### Step 5. Entry point (`src/server.js`)

Call `loadConfig(process.env)`, pass the result to `createApp()`, listen on `config.port` and log the address. No `try`/`catch`: an invalid `PORT` must stop the start with its message.

### Step 6. Lint config (`eslint.config.js`)

CommonJS flat config: `js.configs.recommended`, then an object with `languageOptions: { sourceType: "commonjs", globals: globals.node }` and `rules: { eqeqeq: "error", "prefer-const": "error", "no-var": "error" }` (`JS-10`). ESLint ignores `node_modules/` by default.

### Step 7. `.env.example` and `requests.http`

`.env.example`: `PORT=3000` and `NODE_ENV=development`, one comment line each. `requests.http`: three requests separated by `###` (health, `GET /api/nope`, `POST /api/health` with body `{bad` and `Content-Type: application/json`), base URL `http://localhost:3000`.

### Step 8. Tests

Write the tests in the table below; `app.test.js` uses the `TEST-2` pattern with `createApp({ port: 0, nodeEnv: "test" })` so morgan is off. Run test and lint until both are clean.

## Interfaces and data

| Method | Path | Request | Responses |
| --- | --- | --- | --- |
| GET | `/api/health` | none | 200 `{ "status": "ok" }` |
| any | unknown path | any | 404 `{ "error": "Route <METHOD> <path> does not exist" }` |
| any | any, JSON body | invalid JSON | 400 `{ "error": "<parser message>" }` |
| any | any | unexpected error | 500 `{ "error": "Internal server error" }`; an error with its own 5xx `status` keeps that status, with the same body |

Every response carries helmet headers and no `X-Powered-By`.

Configuration: `PORT` (default 3000), `NODE_ENV` (default `development`; `test` turns logging off).

Data model: no change. Dependencies: `express@^5.3.0`, `helmet@^9.0.0`, `morgan@^1.12.1`; dev: `eslint@^9.39.5`, `@eslint/js@^9.39.5`, `globals@^17.15.0`.

## Tests

| ID | File | Checks | Requirement | New / existing |
| --- | --- | --- | --- | --- |
| T1 | `api/test/config.test.js` | `loadConfig({ PORT: "4000" }).port === 4000`; `loadConfig({}).port === 3000` | R1 | new |
| T2 | `api/test/app.test.js` | `GET /api/health` → 200, body `{ status: "ok" }` | R2 | new |
| T3 | `api/test/app.test.js` | `GET /api/nope` → 404, body `{ error: "Route GET /api/nope does not exist" }` | R3 | new |
| T4 | `api/test/app.test.js` | `POST /api/health` with `{bad` and JSON content type → 400, body has string `error` | R4 | new |
| T5 | `api/test/errors.test.js` | `errorHandler(new Error("db password=x"), …)` with a fake `res` → status 500, body `{ error: "Internal server error" }` (message not leaked); the same error with `status: 503` → status 503, same body; `console.error` stubbed with `t.mock.method` | R4 | new |
| T6 | `api/test/app.test.js` | health response has `x-content-type-options: nosniff` and no `x-powered-by` | R5 | new |

Why T4 goes through `POST /api/health`: `express.json()` runs before routing, so the parse error reaches `errorHandler` regardless of the route. T5 calls the handler directly because `createApp` has no route that throws, and adding one only for tests would ship dead code.

Commands (from `AGENTS.md`): `npm --prefix api test` (6 tests pass), `npm --prefix api run lint` (no output).

Checks without a test, in PowerShell from the repository root. The server occupies terminal A; requests go in terminal B. Stop the server with Ctrl+C before the next check. Use `curl.exe`: in Windows PowerShell 5.1, `curl` is an alias of `Invoke-WebRequest`.

| Check | Terminal A | Terminal B | Expected |
| --- | --- | --- | --- |
| R1 `PORT` set | `$env:PORT = "4000"; npm --prefix api start` | `curl.exe http://localhost:4000/api/health` | `{"status":"ok"}` |
| R1 default port | `Remove-Item Env:PORT; npm --prefix api start` | `curl.exe http://localhost:3000/api/health` | `{"status":"ok"}` |
| R6 logging | `Copy-Item api/.env.example api/.env` (only if `api/.env` is missing), then `npm --prefix api run dev` | `curl.exe http://localhost:3000/api/health` | terminal A shows one line with method, path, status and duration |
| R7 env ignored | `git check-ignore api/.env` | | prints `api/.env` |

## Placeholders and tech debt

| Placeholder | Why | Removed by |
| --- | --- | --- |
| None | | |

## Size

- Production code: about 70 changed lines in 7 files (`config.js` ~12, `errors.js` ~15, `app.js` ~20, `server.js` ~8, `eslint.config.js` ~15, `.env.example` 4, `package.json` scripts/deps). `requests.http`, tests and the lock file do not count.
- New runtime dependencies: `express`, `helmet`, `morgan` (3; the scope accepts the exception for the foundation task).
- Increment budget: fits.

## Risks

- `NODE_ENV=test` not set when `npm test` runs, so morgan would log: mitigated, tests pass `nodeEnv: "test"` to `createApp` directly instead of relying on the environment.
- Express 5 path syntax differs from 4 (`path-to-regexp` v8): no wildcard routes are used; the 404 handler is a plain `app.use` without a path.
- ESLint 10 is the latest but needs Node 22.13: pinned to `^9.39.5`; upgrading Node later allows ESLint 10 (no action now).
- `dev` fails when `api/.env` is missing: README (task-doc-updates) tells the developer to copy `.env.example`.

## Changes since the previous version

- C1: `errorHandler` now sends `error.status` for 5xx errors too; its only difference from `API-6` is the `headersSent` line, with the reason. T5 also checks status 503.
- C2: the manual checks clear `PORT`, use two terminals and `curl.exe`, and create `api/.env` first.
- Suggestions taken: S1 (no `statusCode`, `expose` or custom JSON message), S2 (invalid `PORT` test removed, tests renumbered), S3 (`server.js` described in words), S4 (`headersSent`, no `eslint-disable`). S5 is left to task-doc-updates.
