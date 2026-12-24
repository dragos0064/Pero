const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { createApp } = require("../src/app");

let server;
let baseUrl;

before(async () => {
  server = createApp({ port: 0, nodeEnv: "test" }).listen(0);
  await once(server, "listening");
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test("GET /api/health returns 200 and status ok", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("GET on an unknown route returns 404 in the error format", async () => {
  const response = await fetch(`${baseUrl}/api/nope`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "Route GET /api/nope does not exist" });
});

test("a request with invalid JSON returns 400 in the error format", async () => {
  const response = await fetch(`${baseUrl}/api/health`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{bad",
  });
  assert.equal(response.status, 400);
  assert.equal(typeof (await response.json()).error, "string");
});

test("responses have security headers and no X-Powered-By", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  await response.arrayBuffer();
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-powered-by"), null);
});
