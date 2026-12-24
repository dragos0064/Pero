const { test } = require("node:test");
const assert = require("node:assert/strict");
const { errorHandler } = require("../src/errors");

function createFakeResponse() {
  return {
    headersSent: false,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
    },
  };
}

test("errorHandler hides the message of server errors and keeps their status", (t) => {
  t.mock.method(console, "error", () => {});

  const unexpected = createFakeResponse();
  errorHandler(new Error("db password=x"), {}, unexpected, () => {});
  assert.equal(unexpected.statusCode, 500);
  assert.deepEqual(unexpected.body, { error: "Internal server error" });

  const unavailable = createFakeResponse();
  const error = Object.assign(new Error("db password=x"), { status: 503 });
  errorHandler(error, {}, unavailable, () => {});
  assert.equal(unavailable.statusCode, 503);
  assert.deepEqual(unavailable.body, { error: "Internal server error" });
});
