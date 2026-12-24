const DEFAULT_PORT = 3000;

function loadConfig(env) {
  const port = env.PORT === undefined || env.PORT === "" ? DEFAULT_PORT : Number(env.PORT);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error(`PORT must be an integer between 0 and 65535, got "${env.PORT}"`);
  }
  return { port, nodeEnv: env.NODE_ENV ?? "development" };
}

module.exports = { loadConfig };
