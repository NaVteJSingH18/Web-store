import { env } from '../config/env.js';

function handleDuplicateKeyError(err) {
  const fields = Object.keys(err.keyPattern || err.keyValue || {});
  const field = fields[0];

  if (field === 'email') {
    return {
      statusCode: 409,
      code: 'DUPLICATE_EMAIL',
      message: 'An account with this email address already exists.',
    };
  }

  if (field === 'username') {
    return {
      statusCode: 409,
      code: 'DUPLICATE_USERNAME',
      message: 'This username is already taken.',
    };
  }

  return {
    statusCode: 409,
    code: 'DUPLICATE_VALUE',
    message: 'A record with this unique value already exists.',
  };
}

export function errorHandler(err, _req, res, _next) {
  // Handle malformed JSON request bodies cleanly before falling back to 500.
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'Request body contains malformed JSON.',
      },
    });
  }

  // Handle MongoDB unique index violations (e.g., concurrent duplicate registrations).
  if (err?.code === 11000) {
    const duplicate = handleDuplicateKeyError(err);
    return res.status(duplicate.statusCode).json({
      success: false,
      error: {
        code: duplicate.code,
        message: duplicate.message,
      },
    });
  }

  // Handle Mongoose schema validation errors consistently.
  if (err?.name === 'ValidationError') {
    const details = Object.values(err.errors).map((item) => ({
      field: item.path,
      message: item.message,
    }));

    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed.',
        details,
      },
    });
  }

  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_ERROR';
  const isServerError = statusCode >= 500;

  if (isServerError) {
    console.error('[error]', err);
  }

  const message =
    isServerError && env.nodeEnv === 'production'
      ? 'An unexpected server error occurred.'
      : err.message || 'An unexpected server error occurred.';

  return res.status(statusCode).json({
    success: false,
    error: {
      code,
      message,
      ...(err.details ? { details: err.details } : {}),
    },
  });
}
