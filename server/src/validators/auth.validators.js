import { body } from 'express-validator';

const ALLOWED_REGISTER_FIELDS = new Set(['name', 'username', 'email', 'password']);
const USERNAME_REGEX = /^[a-z0-9](?:[a-z0-9_-]{1,28}[a-z0-9])$/;
const MAX_BCRYPT_BYTES = 72;

export const registerValidation = [
  // Reject unexpected fields (e.g., role, accountStatus) instead of silently trusting or storing them.
  body().custom((value) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new Error('Request body must be a JSON object.');
    }

    const unexpectedFields = Object.keys(value).filter(
      (key) => !ALLOWED_REGISTER_FIELDS.has(key)
    );

    if (unexpectedFields.length > 0) {
      throw new Error(`Unexpected field(s): ${unexpectedFields.join(', ')}.`);
    }

    return true;
  }),

  body('name')
    .isString()
    .withMessage('Name must be a string.')
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage('Name must be between 2 and 80 characters.'),

  body('username')
    .isString()
    .withMessage('Username must be a string.')
    .trim()
    .toLowerCase()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters.')
    .matches(USERNAME_REGEX)
    .withMessage(
      'Username may contain lowercase letters, numbers, hyphens, and underscores, and must start and end with a letter or number.'
    ),

  body('email')
    .isString()
    .withMessage('Email address must be a string.')
    .trim()
    .toLowerCase()
    .isLength({ max: 254 })
    .withMessage('Email address is too long.')
    .isEmail()
    .withMessage('Please provide a valid email address.'),

  body('password')
    .isString()
    .withMessage('Password must be a string.')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters.')
    .custom((value) => {
      // bcrypt silently truncates inputs longer than 72 UTF-8 bytes.
      if (Buffer.byteLength(value, 'utf8') > MAX_BCRYPT_BYTES) {
        throw new Error('Password cannot exceed 72 bytes.');
      }
      return true;
    }),
];
