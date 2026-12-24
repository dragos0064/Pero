function notFound(req, res) {
  res.status(404).json({ error: `Route ${req.method} ${req.path} does not exist` });
}

// Express recognizes an error handler by its four parameters.
function errorHandler(error, req, res, next) {
  // The status of a started response cannot change; Express closes the connection.
  if (res.headersSent) return next(error);
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);
  res.status(status).json({ error: status >= 500 ? "Internal server error" : error.message });
}

module.exports = { notFound, errorHandler };
