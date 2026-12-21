import { checkDatabaseHealth } from '../../config/database.js';
import { env } from '../../config/env.js';

/**
 * Returns combined server and PostgreSQL health status.
 */
export async function getSystemHealth() {
  const dbHealth = await checkDatabaseHealth();

  return {
    status: dbHealth.status === 'connected' ? 'ok' : 'degraded',
    server: 'up',
    database: dbHealth.status,
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Returns dedicated PostgreSQL reachability status.
 */
export async function getDatabaseHealth() {
  const dbHealth = await checkDatabaseHealth();

  return {
    database: dbHealth.status,
    ...(dbHealth.latencyMs !== undefined && { latencyMs: dbHealth.latencyMs }),
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
  };
}
