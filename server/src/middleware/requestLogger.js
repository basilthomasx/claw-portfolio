import { env } from '../config/env.js';

/**
 * Lightweight HTTP request logger middleware.
 */
export function requestLogger(req, res, next) {
  if (env.isTest) {
    return next();
  }

  const start = performance.now();

  res.on('finish', () => {
    const durationMs = Math.round(performance.now() - start);
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${durationMs}ms`
    );
  });

  next();
}
