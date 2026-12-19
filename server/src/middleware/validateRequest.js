import { validationResult } from 'express-validator';
import { AppError } from '../utils/AppError.js';

export function validateRequest(req, _res, next) {
  const result = validationResult(req);

  if (result.isEmpty()) {
    return next();
  }

  const details = result.array({ onlyFirstError: true }).map((err) => ({
    field: err.path || 'request',
    message: err.msg,
  }));

  return next(new AppError('Validation failed.', 400, 'VALIDATION_ERROR', details));
}
