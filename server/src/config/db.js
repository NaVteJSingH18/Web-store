import mongoose from 'mongoose';
import { env } from './env.js';

const READY_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

let lastConnectionError = null;

export async function connectDatabase() {
  if (!env.isMongoConfigured) {
    lastConnectionError = 'MONGO_URI is not configured';
    return false;
  }

  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    lastConnectionError = null;
    console.log('[db] Connected to MongoDB');
    return true;
  } catch (error) {
    // Keep only the error message so raw connection strings never leak into /api/health.
    lastConnectionError = error.message || 'Failed to connect to MongoDB';
    console.error(`[db] MongoDB connection failed: ${lastConnectionError}`);
    return false;
  }
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

export function getDatabaseStatus() {
  const readyState = mongoose.connection.readyState;
  const state = env.isMongoConfigured
    ? READY_STATES[readyState] || 'unknown'
    : 'not_configured';

  return {
    configured: env.isMongoConfigured,
    ready: readyState === 1,
    state,
    ...(readyState !== 1 && lastConnectionError ? { detail: lastConnectionError } : {}),
  };
}
