import { Router } from 'express';
import { env } from '../config/env.js';
import { getDatabaseStatus } from '../config/db.js';

const router = Router();

router.get('/', (_req, res) => {
  const database = getDatabaseStatus();

  // Distinguish Express server liveness from database readiness.
  res.status(200).json({
    success: true,
    data: {
      status: database.ready ? 'ok' : 'degraded',
      server: {
        ready: true,
        environment: env.nodeEnv,
      },
      database,
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;
