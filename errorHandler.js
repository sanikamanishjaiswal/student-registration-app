const { messagePage } = require('../views/templates');

// Runs when no route matched the request
function notFound(req, res) {
  if (req.originalUrl.startsWith('/api')) {
    return res.status(404).json({ error: 'Resource not found' });
  }
  res.status(404).send(messagePage('404 - Page Not Found', 'The page you requested does not exist.'));
}

// Central error handler: Express identifies it by its four parameters
function errorHandler(err, req, res, next) {
  console.error(err.stack);
  if (res.headersSent) return next(err);

  const status = err.status || 500;
  // Internal details are never shown to the user for server errors
  const message = status < 500 ? 'The request could not be processed.' : 'Something went wrong on the server.';

  if (req.originalUrl.startsWith('/api')) {
    return res.status(status).json({ error: message });
  }
  res.status(status).send(messagePage(`${status} - Error`, message));
}

module.exports = { notFound, errorHandler };
