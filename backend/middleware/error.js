import { validationResult } from 'express-validator';

// Collects express-validator errors into one response
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
  }
  next();
};

export const notFound = (req, res, next) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

// Single source of truth for error responses
export const errorHandler = (err, req, res, next) => {
  let status = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Server error';

  // Duplicate key (e.g. email already registered)
  if (err.code === 11000) {
    status = 400;
    message = 'Email is already registered';
  }
  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors)[0].message;
  }
  // Bad ObjectId
  if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid resource id';
  }

  res.status(status).json({
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};
