---
task: web-foundation
artifact: scope
version: 1
status: confirmed        # draft | confirmed (only after the user confirms)
branch: web-foundation
roadmap_item: web-foundation
---

# Scope: Vue app foundation

## Goal

The user can open Pero in a browser, on a phone or a desktop, and move between its pages; the home page shows that the web app reaches the API.

## Requirements

| ID | Requirement | Acceptance criterion |
| --- | --- | --- |
| R1 | `web/` is a create-vue project in JavaScript with Vue Router, Pinia, Vitest and ESLint | After `npm --prefix web ci`, `npm --prefix web run build` succeeds, the unit tests pass and lint reports nothing. |
| R2 | One layout for all pages: header, navigation, main area, texts in Romanian | When any page is open, then the header with "Pero", the navigation and the page title are visible. |
| R3 | Routes `/`, `/lines`, `/fares`, `/cards`, `/validator`, `/admin`, `/login` | When a navigation link is clicked, then its page opens without a full reload and the link is marked as active. |
| R4 | Pages that are not built yet show their title and "În curând" | When `/lines` is opened, then the page shows "Linii" and "În curând". |
| R5 | Unknown addresses show a "Pagina nu există" page with a link home | When `/nope` is opened, then that page is shown. |
| R6 | Responsive navigation: a bar at the bottom on phones, links in the header on wide screens (`VUE-8`) | At 360 px the bar is at the bottom, with targets of at least 44 px and no horizontal scroll; at 1024 px the links are in the header. |
| R7 | API client `src/api/client.js`: prefixes `/api`, parses JSON, turns error answers into an `Error` with `status` and the server message (`VUE-4`) | Given an answer 404 with `{ "error": "x" }`, when the client is called, then it throws an `Error` with message "x" and status 404. |
| R8 | The home page calls `GET /api/health` through the Vite proxy and shows a loading, connected or error state (`VUE-7`) | With the API running, the page shows "Conectat la server"; with the API stopped, it shows "Serverul nu răspunde". |

Links: Acasă, Linii, Tarife, Cardurile mele in the main navigation; Validator, Administrare and Cont in the header.

## Out of scope

- Data on the pages (`read-lines-fares` and later), Pinia stores (none is needed yet).
- Sign-in, the ID token in the API client, route guards and hiding links by role (`authentication`).
- Dark theme, translations, PWA installation.

## Options considered

| Option | Pros | Cons | Decision |
| --- | --- | --- | --- |
| Plain CSS, scoped per component, with CSS variables | no dependency, easy to explain and change | components are styled by hand | chosen (user) |
| Vuetify | ready-made components | large library to learn and justify | rejected |
| Tailwind CSS | fast to write, small output | class vocabulary to learn | rejected |
| Bottom bar on phones | main pages always one tap away, only CSS | room for four or five links | chosen (user) |
| Hamburger menu | room for more links | one more tap, state to manage | rejected |
| Update Node.js to 22.24 | current create-vue, jsdom and ESLint 10 | the user installs it | chosen (user) |
| Stay on Node.js 22.12 | nothing to install | older create-vue, happy-dom instead of jsdom | rejected |

Sources:

- https://vuejs.org/guide/scaling-up/tooling
- https://unpkg.com/create-vue@3.23.0/README.md
- https://nodejs.org/dist/index.json
- https://www.c-sharpcorner.com/article/best-vue-ui-libraries-for-2026-which-one-should-you-choose/

## Constraints and assumptions

- Node.js 22.24 must be installed before task-development: create-vue needs 22.18, jsdom 22.22.2.
- Current versions on npm: Vue 3.5, Vite 8, Vue Router 5, Pinia 4, Vitest 5.
- Paths and code are in English, visible texts in Romanian. In development the API listens on port 3000.

## Impact

- Code areas touched: new `web/` directory; `api/` does not change.
- Blast radius: low; nothing depends on the web app yet.
- Increment budget: about 250 lines in about 10 files, without generated files; fits. Runtime dependencies: 3 (`vue`, `vue-router`, `pinia`) instead of 1, an exception for the foundation task, since `AGENTS.md` names all three.

## Split and placeholders

One shared placeholder page serves the six routes not built yet: `/lines` and `/fares` are replaced by `read-lines-fares`, `/login` by `authentication`, `/admin` by `admin-crud-ui`, `/cards` by `card-ui`, `/validator` by `validator-ui`.

## Follow-ups

- eslint-10: update ESLint in `api/` to version 10 once Node.js is updated (removes TD-app-foundation-1)

## Open questions

- None
