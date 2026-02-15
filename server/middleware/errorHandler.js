// Middleware for error handling
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Error handler middleware
const errorHandler = (err, req, res, next) => {
  const { statusCode, message } = err;

  console.error(`[ERROR] ${statusCode} - ${message}`);

  res.status(statusCode || 500).json({
    success: false,
    error: message || 'Internal server error',
    statusCode: statusCode || 500,
  });
};

// Async wrapper for route handlers
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  AppError,
  errorHandler,
  asyncHandler,
};
