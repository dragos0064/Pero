const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const { notFound, errorHandler } = require("./errors");

function createApp(config) {
  const app = express();

  // First, so that error responses get the security headers too.
  app.use(helmet());
  if (config.nodeEnv !== "test") app.use(morgan("dev"));
  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
