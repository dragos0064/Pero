# Security standards

Scope: authentication, authorization, secrets and HTTP security, in `api/` and `web/`. Rule IDs (`SEC-<n>`) are cited in plans, critiques and reviews. Based on the course pages [Securing your database](https://mihai-gheorghe.gitbook.io/tic/firebase/securing-your-database.md) and [ExpressJS](https://mihai-gheorghe.gitbook.io/tic/backend-programming/expressjs.md).

## SEC-1. Passwords are handled only by Firebase Authentication

The web app signs users in with the Firebase Auth client SDK. The API and Firestore never receive, store or log a password.

## SEC-2. Sign-in errors do not reveal which accounts exist

The web app shows one message for an unknown e-mail and a wrong password ("E-mail sau parolă greșită").

## SEC-3. The API verifies Firebase ID tokens

An `authenticate` middleware reads `Authorization: Bearer <idToken>`, verifies it with `getAuth().verifyIdToken(token)` and stores `{ uid, email, admin }` in `req.user`. A missing, invalid or expired token gets 401.

## SEC-4. Every write route requires authentication

`POST`, `PATCH` and `DELETE` routes always run `authenticate` first. Reads of public data (lines, fares) may be open; reads of personal data (cards, trips) are not.

## SEC-5. Authorization after authentication

Role checks run after `authenticate` and answer 403 when the user is known but not allowed. The role is a custom claim (`admin: true`), checked with a middleware factory `requireRole("admin")`. A passenger reads and changes only the cards and trips whose `ownerId` is their `uid`; a card of another user answers 404, so its existence is not revealed.

## SEC-6. Secrets come from the environment

`GOOGLE_APPLICATION_CREDENTIALS`, `QR_SECRET` and every key come from environment variables, in development from `api/.env`. `.env*` files and key files are in `.gitignore`. The API refuses to start without `QR_SECRET`. The Firebase web config (`apiKey`, `projectId`) is public by design and comes from `web/.env.local` (`VITE_FIREBASE_*`).

## SEC-7. Security headers and rate limiting

`helmet()` on every response. `express-rate-limit` on `POST /api/validations`, then 429 in the standard error format.

## SEC-8. CORS only for known origins

In development the web app calls the API through the Vite proxy, so CORS is not needed; in production, the allowed origin is named explicitly.

## SEC-9. Input is checked against what is allowed

Validation accepts known-good shapes (allow-lists, lengths, formats, number ranges) instead of removing "dangerous" characters. Never trust a value only because the web app checked it.

## SEC-10. No secrets in logs; dependencies checked

Logs never contain tokens or keys. `npm audit` runs before a release.

## SEC-11. The browser never writes to Firestore

The Admin SDK bypasses security rules, so every authorization check stays in the API. `firestore.rules` deny all browser writes; a browser read is allowed only when a decision in `docs/ARCHITECTURE.md` needs it, only for signed-in users and only for their own documents. The service account key never reaches a commit or the browser.

## SEC-12. QR tokens are short-lived and single-purpose

A QR token is a JSON Web Token signed with `QR_SECRET` (HS256), holding only the card ID and a `jti`, with an expiry of at most 60 seconds. Verification fixes the algorithm. A `jti` that was already used is rejected, so one QR charges the card once.
