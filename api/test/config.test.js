const { test } = require("node:test");
const assert = require("node:assert/strict");
const { loadConfig } = require("../src/config");

test("loadConfig reads PORT and defaults to 3000", () => {
  assert.equal(loadConfig({ PORT: "4000" }).port, 4000);
  assert.equal(loadConfig({}).port, 3000);
});
