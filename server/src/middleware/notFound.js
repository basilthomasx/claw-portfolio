import { ApiError } from '../utils/ApiError.js';

/**
 * 404 Not Found middleware for unmatched routes.
 */
export function notFound(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}
