import { env } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import app from './app.js';

let server;

async function startServer() {
  await connectDatabase();

  server = app.listen(env.port, () => {
    console.log(`[server] Listening on http://localhost:${env.port} (${env.nodeEnv})`);
  });
}

async function shutdown(signal) {
  console.log(`[server] Received ${signal}. Shutting down cleanly...`);

  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }

  await disconnectDatabase();
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer();
