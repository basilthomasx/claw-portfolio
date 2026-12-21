import { env } from '../config/env.js';

/**
 * Centralized Express error-handling middleware.
 * Never leaks stack traces or sensitive details in production.
 */
export function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.isOperational ? err.message : 'Internal server error';
  let details = err.details || undefined;

  // Handle malformed JSON payloads from express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Malformed JSON request body';
  }

  if (statusCode >= 500 && !env.isTest) {
    console.error(`[error] ${statusCode} - ${err.message}`);
  }

  const payload = {
    success: false,
    message,
    ...(details && { details }),
    ...(env.isDevelopment && err.stack && { stack: err.stack }),
  };

  res.status(statusCode).json(payload);
}
