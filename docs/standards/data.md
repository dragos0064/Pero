# Data standards

Scope: persistence in Cloud Firestore, in `api/`. Rule IDs (`DATA-<n>`) are cited in plans, critiques and reviews. Based on the course pages [Google Cloud Firestore](https://mihai-gheorghe.gitbook.io/tic/firebase/setting-up-firebase.md) and [NoSQL Databases](https://mihai-gheorghe.gitbook.io/tic/firebase/nosql-databases.md).

## DATA-1. All persistence goes through repository modules

Routes call functions in `api/src/repositories/` (for example `linesRepository.findAll()`); they never call Firestore directly. Each repository owns one collection.

## DATA-2. Repository functions are asynchronous and return plain objects

Every function returns a promise. Documents are returned as plain objects with a string `id`; Firestore timestamps become ISO 8601 strings.

## DATA-3. Documents are shaped after the queries

A document holds what one screen shows together, even if some data is repeated (denormalization); relations are kept as IDs plus the copied fields the screen needs, as `{ id, name }`. No collection exists only to join two others.

## DATA-4. Firestore through one module

`api/src/firestore.js` initializes the Admin SDK once and exports the database; the rest of the app imports it. Credentials come from `GOOGLE_APPLICATION_CREDENTIALS`; the emulator is selected with `FIRESTORE_EMULATOR_HOST`.

## DATA-5. Check-then-write runs as one operation

A rule like "the balance must not go below zero" or "a QR is used once" is checked and written in the same `db.runTransaction()`. Otherwise two simultaneous requests can both pass the check.

## DATA-6. Copies are kept up to date

When a copied field changes at its source (a line is renamed), the API updates the copies that must follow it in a batch, found with a `where` query. Copies that record history (the price paid, the names on a past trip) are never changed.

## DATA-7. Deleting a referenced document is refused

A line or fare that cards or trips reference answers 409 Conflict on delete; the decision is in `docs/ARCHITECTURE.md`.

## DATA-8. Updates change only the given fields

A partial update changes the fields received and keeps the others; updating a document that does not exist is an error (404 in the API).

## DATA-9. Numbers that count use increments

Counters and balances change with `FieldValue.increment()` or inside a transaction, never by writing a value computed from an older read.

## DATA-10. Seed and test data are separate from real data

Seed scripts and tests run against the Firestore emulator or a separate project, never mixed with real data.
