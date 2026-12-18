# Pero

Digital public transport tickets for Bucharest. Passengers keep virtual cards (a balance or a subscription) and show a QR code on their phone instead of a plastic card; a validator page scans it and charges the card. Admins manage lines, stations and fares.

Vue 3 single-page app (`web/`), REST API in Express 5 (`api/`), Cloud Firestore and Firebase Authentication.

Status: no code yet. The increments are listed in `docs/ROADMAP.md`; the design is in `docs/ARCHITECTURE.md`.

## Features

| Feature | Interface | Since |
| --- | --- | --- |
| None yet | | |

## Requirements

- Node.js 22 or newer, with npm
- A Firebase project with Firestore and Authentication (e-mail and password)
- Git, and GitHub CLI (`gh`) for pull requests
- A coding agent that reads skills, for example Claude Code or Antigravity CLI (`agy`)

## Development workflow

Every change is a task that goes through eight phases, each one a skill in `.agents/skills/`; the rules are in `AGENTS.md`. A task starts with `/task-scoping`, which takes the next roadmap item when it gets no request. The later phases (`/task-planning`, `/task-plan-critique`, `/task-development`, `/task-code-review`, `/task-testing`, `/task-gitops`, `/task-doc-updates`) find the task from the current branch. The files of a task are in `work/<slug>/` while it is open and in `work/done/<slug>/` after it is finished.

The workflow comes from [agent-assisted-development-workflow](https://github.com/or-mihai-or-gheorghe/agent-assisted-development-workflow).
