# Vue standards

Scope: the web app in `web/src/`. Rule IDs (`VUE-<n>`) are cited in plans, critiques and reviews. Based on the course page [Vue projects with Vite](https://mihai-gheorghe.gitbook.io/tic/advanced-vuejs/vite.md).

## VUE-1. Single-file components with `<script setup>`

Components use the Composition API in `<script setup>`. Views (one per route) are in `views/`, reusable components in `components/`.

## VUE-2. Components are small and receive data through props

A component that lists items, edits one and calls the API does three things. Split it: lists and forms get data through props and report changes through emitted events.

## VUE-3. Shared state lives in Pinia

Data used by more than one view (the signed-in user, lines, fares, cards) lives in a Pinia store in `stores/`, with setup-style stores. A store exposes the state, getters and the actions that call the API; components do not call `fetch` directly.

## VUE-4. One API client

`src/api/client.js` wraps `fetch`: it prefixes `/api`, adds the ID token of the signed-in user, parses JSON and turns error responses into an `Error` with `status` and the server message.

## VUE-5. Routes declare who may open them

Routes that need a user carry `meta: { requiresAuth: true }`, admin routes `meta: { requiresAdmin: true }`. A global `beforeEach` guard redirects to the login page or home. The guard only improves the experience; the API enforces access (`SEC-4`, `SEC-5`).

## VUE-6. Forms validate before sending and show server errors

Every field is checked on input and on submit, with a message next to the field, in Romanian. Errors from the API (400, 401, 403, 409) are shown to the user, never only logged.

## VUE-7. Loading, empty and error states

Every view that loads data shows a loading state, an empty state and an error state.

## VUE-8. Responsive layout

The layout works from 360 px wide (phone) to desktop: mobile first, CSS grid or flexbox, no fixed widths. Touch targets are at least 44 px.

## VUE-9. ES modules in the web app

The web app uses ES modules (`import`, `export`), as Vite requires; `JS-6` (CommonJS) applies to the API.
