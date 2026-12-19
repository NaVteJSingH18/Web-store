import mongoose from 'mongoose';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[a-z0-9](?:[a-z0-9_-]{1,28}[a-z0-9])$/;

function isSafeHttpUrl(value) {
  if (!value) {
    return true;
  }

  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isSafeGitHubUrl(value) {
  if (!value) {
    return true;
  }

  try {
    const parsed = new URL(value);
    const hostname = parsed.hostname.toLowerCase();
    const isHttpsOrHttp = parsed.protocol === 'https:' || parsed.protocol === 'http:';
    const isGitHubHost = hostname === 'github.com' || hostname === 'www.github.com';
    return isHttpsOrHttp && isGitHubHost && parsed.pathname.length > 1;
  } catch {
    return false;
  }
}

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters.'],
      maxlength: [80, 'Name cannot exceed 80 characters.'],
    },
    username: {
      type: String,
      required: [true, 'Username is required.'],
      trim: true,
      lowercase: true,
      minlength: [3, 'Username must be at least 3 characters.'],
      maxlength: [30, 'Username cannot exceed 30 characters.'],
      match: [
        USERNAME_REGEX,
        'Username may contain lowercase letters, numbers, hyphens, and underscores, and must start and end with a letter or number.',
      ],
    },
    email: {
      type: String,
      required: [true, 'Email address is required.'],
      trim: true,
      lowercase: true,
      maxlength: [254, 'Email address is too long.'],
      match: [EMAIL_REGEX, 'Please provide a valid email address.'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required.'],
      // Excluded from query results by default; login explicitly opts in with .select('+passwordHash').
      select: false,
    },
    role: {
      type: String,
      enum: {
        values: ['contributor', 'admin'],
        message: 'Role must be contributor or admin.',
      },
      default: 'contributor',
      required: true,
    },
    accountStatus: {
      type: String,
      enum: {
        values: ['active', 'suspended'],
        message: 'Account status must be active or suspended.',
      },
      default: 'active',
      required: true,
    },
    // Incremented on password change, forced logout, or admin suspension to invalidate older JWTs.
    tokenVersion: {
      type: Number,
      default: 0,
      min: 0,
      required: true,
      validate: {
        validator: Number.isInteger,
        message: 'Token version must be an integer.',
      },
    },
    bio: {
      type: String,
      trim: true,
      maxlength: [300, 'Bio cannot exceed 300 characters.'],
      default: '',
    },
    institution: {
      type: String,
      trim: true,
      maxlength: [120, 'Institution name cannot exceed 120 characters.'],
      default: '',
    },
    githubUrl: {
      type: String,
      trim: true,
      maxlength: [255, 'GitHub URL cannot exceed 255 characters.'],
      default: '',
      validate: {
        validator: isSafeGitHubUrl,
        message: 'GitHub URL must point to a valid github.com profile or resource.',
      },
    },
    portfolioUrl: {
      type: String,
      trim: true,
      maxlength: [255, 'Portfolio URL cannot exceed 255 characters.'],
      default: '',
      validate: {
        validator: isSafeHttpUrl,
        message: 'Portfolio URL must be a valid http:// or https:// URL.',
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        delete ret.tokenVersion;
        delete ret.__v;
        return ret;
      },
    },
  }
);

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ username: 1 }, { unique: true });

userSchema.methods.toPublicProfile = function toPublicProfile() {
  return {
    id: this._id,
    name: this.name,
    username: this.username,
    bio: this.bio,
    institution: this.institution,
    githubUrl: this.githubUrl,
    portfolioUrl: this.portfolioUrl,
    createdAt: this.createdAt,
  };
};

userSchema.methods.toAuthProfile = function toAuthProfile() {
  return {
    id: this._id,
    name: this.name,
    username: this.username,
    email: this.email,
    role: this.role,
    accountStatus: this.accountStatus,
    bio: this.bio,
    institution: this.institution,
    githubUrl: this.githubUrl,
    portfolioUrl: this.portfolioUrl,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const User = mongoose.model('User', userSchema);

export default User;
