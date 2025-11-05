export function errorHandler(err, req, res, next) {
  console.error('Error:', err);

  // Custom known error with status code
  const status = err.status || 500;
  const message = err.message || 'Internal server error';

  // In production, you might hide stack traces
  res.status(status).json({
    success: false,
    message,
    // Uncomment during dev only
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
}

// Helper to wrap async controllers and automatically forward exceptions
export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}