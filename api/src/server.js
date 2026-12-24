const { loadConfig } = require("./config");
const { createApp } = require("./app");

const config = loadConfig(process.env);

createApp(config).listen(config.port, (error) => {
  // Express 5 also calls this callback when listening fails, for example on a busy port.
  if (error) throw error;
  console.log(`Pero API listening on http://localhost:${config.port}`);
});
