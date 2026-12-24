# Roadmap

Each item is one increment, developed as a task (see `AGENTS.md`). Status: planned or done. The "Stage" column is the development stage of the assignment that the item covers.

| # | Stage | Slug | Increment | Status | Pull request |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | app-foundation | `api/`: Express 5 app built separately from the server, configuration from environment variables, request logging, helmet, health check `GET /api/health`, JSON 404 and error handler, ESLint and `node:test` setup | done | [#1](https://github.com/dragos0064/Pero/pull/1) |
| 2 | 2 | web-foundation | `web/`: create-vue project with Vue Router, Pinia, Vitest and ESLint; app layout (header, navigation, main area); routes with placeholder views; Vite proxy from `/api` to the API | planned | |
| 3 | 3 | firestore-connection | `api/src/firestore.js` with the Admin SDK (credentials from the environment, emulator support); `firestore.rules` that deny all browser reads and writes; `firebase.json` for the emulator | planned | |
| 4 | 4 | read-lines-fares | `GET /api/lines`, `GET /api/lines/:id`, `GET /api/fares`; reusable list and card components; responsive pages for lines (with stations) and fares | planned | |
| 5 | 5 | seed-data | `api/scripts/seed.js` with Faker: lines of each type (metro, tram, bus) with their stations, fares, demo cards and trips | planned | |
| 6 | 6 | authentication | Firebase Authentication (e-mail and password) in `web/`; `authenticate` middleware that verifies the ID token with the Admin SDK; `requireRole("admin")` from a custom claim; login and register views; navigation guards | planned | |
| 7 | 7 | admin-write-api | `POST`, `PATCH`, `DELETE` for lines and fares, admin only, with validation; renaming a line updates its copies in batch; a line or fare in use cannot be deleted (409) | planned | |
| 8 | 7 | card-api | Passenger cards: `GET/POST/PATCH/DELETE /api/cards` for the owner; simulated top-up `POST /api/cards/:id/top-ups`; subscription purchase | planned | |
| 9 | 7 | validation-api | `POST /api/cards/:id/qr` issues a short-lived signed token; `POST /api/validations` checks it and charges the card in a Firestore transaction; `GET /api/trips` for the owner | planned | |
| 10 | 8 | admin-crud-ui | Admin forms for lines (with stations) and fares: create, edit, delete with confirmation; Pinia stores | planned | |
| 11 | 8 | card-ui | Passenger pages: my cards, create, rename, delete, top-up, subscription, QR screen with countdown | planned | |
| 12 | 8 | validator-ui | Validator page: choose line and station, scan the QR with the camera, show accepted or rejected; trip history page | planned | |
| 13 | 9 | validation-messages | Client-side validation with messages next to the fields; API errors shown to the user (field errors, 401, 403, 409); notifications | planned | |
| 14 | 10 | realtime-balance | Bonus: Firebase Auth in the browser plus a Firestore rule that lets owners read their own card; live balance with `onSnapshot` | planned | |
| 15 | 10 | trips-sorting-scroll | Bonus: trip history sorted by several criteria and loaded with infinite scroll (cursor pagination) | planned | |
| 16 | 10 | deployment | Bonus: deploy the web app (Firebase Hosting), the API and the database; CORS for the web app's address; README with usage instructions | planned | |

## Follow-ups

Items found while working on other tasks, not yet scheduled.

| Slug | Description | Found in |
| --- | --- | --- |
| None | | |
