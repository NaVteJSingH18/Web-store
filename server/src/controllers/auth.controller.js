import bcrypt from 'bcrypt';
import User from '../models/User.js';
import { AppError } from '../utils/AppError.js';

const BCRYPT_SALT_ROUNDS = 12;

export async function register(req, res, next) {
  try {
    // Explicitly pick only allowed registration fields; never trust role/status from client input.
    const { name, username, email, password } = req.body;

    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    })
      .select('email username')
      .lean();

    if (existingUser) {
      if (existingUser.email === email) {
        return next(
          new AppError(
            'An account with this email address already exists.',
            409,
            'DUPLICATE_EMAIL'
          )
        );
      }

      return next(new AppError('This username is already taken.', 409, 'DUPLICATE_USERNAME'));
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);

    const user = await User.create({
      name,
      username,
      email,
      passwordHash,
      role: 'contributor',
      accountStatus: 'active',
    });

    return res.status(201).json({
      success: true,
      message: 'Registration successful.',
      data: {
        user: user.toAuthProfile(),
      },
    });
  } catch (error) {
    return next(error);
  }
}
