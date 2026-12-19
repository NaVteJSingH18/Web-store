import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverRoot = path.resolve(__dirname, '../..');

// Load variables from server/.env regardless of which directory node is invoked from.
dotenv.config({ path: path.join(serverRoot, '.env') });

const rawPort = process.env.PORT ?? '5000';
const port = Number(rawPort);

if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  console.error(`[env] Invalid PORT value "${rawPort}". Expected an integer between 1 and 65535.`);
  process.exit(1);
}

const nodeEnv = process.env.NODE_ENV || 'development';
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const mongoUri = (process.env.MONGO_URI || '').trim();

if (!mongoUri && nodeEnv === 'production') {
  console.error('[env] Missing required environment variable: MONGO_URI');
  process.exit(1);
}

if (!mongoUri && nodeEnv !== 'production') {
  console.warn(
    '[env] MONGO_URI is not set. Copy server/.env.example to server/.env and add your MongoDB Atlas URI to connect the database.'
  );
}

export const env = Object.freeze({
  nodeEnv,
  port,
  clientOrigin,
  mongoUri,
  isMongoConfigured: Boolean(mongoUri),
});
