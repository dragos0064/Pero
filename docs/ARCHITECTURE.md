# Architecture

## Overview

Two apps in one repository. `web/` is a Vue 3 single-page app; `api/` is a stateless REST API in Express 5 that alone reads and writes Cloud Firestore, through the Firebase Admin SDK. Users sign in with Firebase Authentication in the browser; every API request carries the Firebase ID token in the `Authorization` header and the API verifies it. No code exists yet; the components appear with the increments in `docs/ROADMAP.md`.

```
browser (Vue, Pinia)  --HTTP/JSON + ID token-->  Express API  --Admin SDK-->  Firestore
        |                                              |
        +------ Firebase Auth (sign-in) ----------------+ (token verification)
```

## Components

| Component | Location | Responsibility |
| --- | --- | --- |
| None yet | | |

## Data model

Planned. Documents are shaped after the screens that read them; relations are kept as IDs, and the names shown with them are copied (denormalized).

| Collection | Fields | Read by |
| --- | --- | --- |
| `lines` | `name` ("M2", "41"), `type` (`metro`, `tram`, `bus`), `stations`: array of `{ id, name }` in route order | line list, line page, validator |
| `fares` | `name`, `kind` (`single` or `subscription`), `price`, `validMinutes` or `validDays`, `lineTypes` | fare list, card page, validator |
| `cards` | `ownerId`, `label`, `balance`, `subscription`: `{ fareId, fareName, validUntil }` or `null`, `createdAt` | my cards, QR screen, validator |
| `trips` | `cardId`, `ownerId`, `line`: `{ id, name, type }`, `station`: `{ id, name }`, `fare`: `{ id, name }`, `pricePaid`, `validatedAt` | trip history |

## Request flow

To be described by the first increments.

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
