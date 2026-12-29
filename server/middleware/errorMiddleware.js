// 404 for any route that didn't match
export const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Not found - ${req.originalUrl}`));
};

// Centralized error handler: every controller just calls next(error)
// and this turns it into a consistent JSON response.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || 'Server error';

  // Invalid MongoDB ObjectId, e.g. /api/transactions/abc
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid ID format';
  }

  // Mongoose schema validation failed
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }

  // Duplicate unique key (e.g. email already registered)
  if (err.code === 11000) {
    statusCode = 409;
    message = 'Email is already registered';
  }

  res.status(statusCode).json({
    message,
    // Only show stack traces while developing
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};
