# Pero

Digital public transport tickets for Bucharest. Passengers keep virtual cards (a balance or a subscription) and show a QR code on their phone instead of a plastic card; a validator page scans it and charges the card. Admins manage lines, stations and fares.

Vue 3 single-page app (`web/`), REST API in Express 5 (`api/`), Cloud Firestore and Firebase Authentication.

Status: the API foundation in `api/` runs; the web app, the database and sign-in are not there yet. The increments are listed in `docs/ROADMAP.md`; the design is in `docs/ARCHITECTURE.md`.

## Features

| Feature | Interface | Since |
| --- | --- | --- |
| Health check | `GET /api/health` answers `{ "status": "ok" }` | app-foundation |
| JSON errors | every error answers `{ "error": "<message>" }` | app-foundation |

## Requirements

- Node.js 22.12 or newer, with npm
- From the task `firestore-connection` on: a Firebase project with Firestore and Authentication (e-mail and password)
- Git, and GitHub CLI (`gh`) for pull requests
- A coding agent that reads skills, for example Claude Code or Antigravity CLI (`agy`)

## Install and run

From the repository root, in PowerShell:

```powershell
npm --prefix api ci
Copy-Item api/.env.example api/.env
npm --prefix api run dev
```

The API listens on `http://localhost:3000` and restarts when a file changes. `npm --prefix api start` runs it without the restart and without reading `api/.env`.

| Variable | Default | Meaning |
| --- | --- | --- |
| `PORT` | `3000` | port of the API |
| `NODE_ENV` | `development` | `test` turns the request log off |

## Test

```powershell
npm --prefix api test
npm --prefix api run lint
```

Manual requests are in `api/requests.http`; in a second terminal, `curl.exe http://localhost:3000/api/health` does the first one.

## Development workflow

Every change is a task that goes through eight phases, each one a skill in `.agents/skills/`; the rules are in `AGENTS.md`. A task starts with `/task-scoping`, which takes the next roadmap item when it gets no request. The later phases (`/task-planning`, `/task-plan-critique`, `/task-development`, `/task-code-review`, `/task-testing`, `/task-gitops`, `/task-doc-updates`) find the task from the current branch. The files of a task are in `work/<slug>/` while it is open and in `work/done/<slug>/` after it is finished.

The workflow comes from [agent-assisted-development-workflow](https://github.com/or-mihai-or-gheorghe/agent-assisted-development-workflow).
