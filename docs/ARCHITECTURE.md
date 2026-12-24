# Architecture

## Overview

Two apps in one repository. `web/` is a Vue 3 single-page app; `api/` is a stateless REST API in Express 5 that alone reads and writes Cloud Firestore, through the Firebase Admin SDK. Users sign in with Firebase Authentication in the browser; every API request carries the Firebase ID token in the `Authorization` header and the API verifies it. The components appear with the increments in `docs/ROADMAP.md`; so far only the API foundation exists.

```
browser (Vue, Pinia)  --HTTP/JSON + ID token-->  Express API  --Admin SDK-->  Firestore
        |                                              |
        +------ Firebase Auth (sign-in) ----------------+ (token verification)
```

## Components

| Component | Location | Responsibility |
| --- | --- | --- |
| Entry point | `api/src/server.js` | reads the configuration, builds the app, listens; stops with an error when it cannot |
| App factory | `api/src/app.js` | `createApp(config)`: middleware and routes, without listening, so tests start it on a free port |
| Configuration | `api/src/config.js` | `loadConfig(env)`: environment variables to a checked configuration object |
| Error handling | `api/src/errors.js` | 404 for unknown routes, one error handler for the whole API |

## Data model

Planned. Documents are shaped after the screens that read them; relations are kept as IDs, and the names shown with them are copied (denormalized).

| Collection | Fields | Read by |
| --- | --- | --- |
| `lines` | `name` ("M2", "41"), `type` (`metro`, `tram`, `bus`), `stations`: array of `{ id, name }` in route order | line list, line page, validator |
| `fares` | `name`, `kind` (`single` or `subscription`), `price`, `validMinutes` or `validDays`, `lineTypes` | fare list, card page, validator |
| `cards` | `ownerId`, `label`, `balance`, `subscription`: `{ fareId, fareName, validUntil }` or `null`, `createdAt` | my cards, QR screen, validator |
| `trips` | `cardId`, `ownerId`, `line`: `{ id, name, type }`, `station`: `{ id, name }`, `fare`: `{ id, name }`, `pricePaid`, `validatedAt` | trip history |

## Request flow

1. `helmet()` sets the security headers, first, so that error responses have them too.
2. `morgan` logs the request (not in tests).
3. `express.json()` parses the body; invalid JSON goes to the error handler with status 400.
4. The route answers. An unknown route gets 404 from `notFound`.
5. Any error reaches `errorHandler`: 4xx with its message, 5xx with a generic message, details only in the server log.

## Decisions

Each decision: what was chosen, why, and the alternatives considered.

| ID | Decision | Reason | Alternatives | Task |
| --- | --- | --- | --- | --- |
| D1 | Only the API reads and writes Firestore; the security rules deny all browser access | one place for validation and authorization; the service account key stays on the server | the browser reads Firestore directly for live updates (kept for the `realtime-balance` bonus, read-only, own documents) | before the first task |
| D2 | Firebase Authentication for sign-in; the API verifies ID tokens with the Admin SDK | no password storage in our code; tokens expire and are signed by Google | own JWT with bcrypt passwords (more code to secure); server sessions (state on the server, against REST) | before the first task |
| D3 | Roles as Firebase custom claims (`admin`), passenger by default | the role travels inside the verified token, no extra read per request | a `role` field in a `users` collection (one more read per request) | before the first task |
| D4 | Denormalized documents: trips copy the line, station and fare names and the price paid | the trip history needs one query and keeps the price at the time of the trip | references only (one read per referenced document, history changes when a fare changes) | before the first task |
| D5 | The QR code holds a short-lived token signed by the API (about 60 s), not the card ID | a screenshot of the QR stops working after a minute; the card ID is never exposed | a static QR with the card ID (can be copied and reused) | before the first task |
| D6 | Validation charges the card in a Firestore transaction | the balance is checked and decreased atomically, so it never goes below zero | read then update (two parallel scans could both pass the check) | before the first task |
| D7 | Top-ups are simulated | no real payment data in a student project | a payment provider in test mode (Stripe), possible later | before the first task |
| D8 | Monorepo with `api/` and `web/` | one history, one roadmap, the workflow commands cover both apps | two repositories | before the first task |
| D9 | morgan for the request log | two lines of code, readable text, used in the course | pino-http (JSON logs, faster, but needs pino-pretty to be read) | app-foundation |
| D10 | `node --watch --env-file` in development | built into Node.js 22, no dependency | nodemon with dotenv (two dependencies, same result) | app-foundation |
