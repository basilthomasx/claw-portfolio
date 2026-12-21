import { PrismaClient } from '@prisma/client';
import { env } from './env.js';

const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.__prismaClient ||
  new PrismaClient({
    log: env.isDevelopment ? ['warn', 'error'] : ['error'],
  });

if (!env.isProduction) {
  globalForPrisma.__prismaClient = prisma;
}

/**
 * Verifies PostgreSQL connectivity using a lightweight query.
 * Never exposes credentials or internal stack traces.
 */
export async function checkDatabaseHealth() {
  if (!env.databaseUrl) {
    return {
      status: 'disconnected',
      reason: 'DATABASE_URL is not configured',
    };
  }

  const start = performance.now();
  try {
    await prisma.$queryRaw`SELECT 1`;
    const latencyMs = Math.round(performance.now() - start);
    return {
      status: 'connected',
      latencyMs,
    };
  } catch {
    return {
      status: 'disconnected',
    };
  }
}

/**
 * Establishes initial database connection on startup.
 * Logs status without crashing the HTTP server so health checks remain observable.
 */
export async function connectDatabase() {
  if (!env.databaseUrl) {
    console.warn('[database] DATABASE_URL not set — skipping PostgreSQL connection.');
    return false;
  }

  try {
    await prisma.$connect();
    await prisma.$queryRaw`SELECT 1`;
    console.log('[database] PostgreSQL connected.');
    return true;
  } catch (err) {
    console.error('[database] PostgreSQL connection failed:', err.message);
    return false;
  }
}

export async function disconnectDatabase() {
  try {
    await prisma.$disconnect();
    console.log('[database] PostgreSQL disconnected.');
  } catch (err) {
    console.error('[database] Error during disconnect:', err.message);
  }
}
