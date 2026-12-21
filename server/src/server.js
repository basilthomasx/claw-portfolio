import http from 'node:http';
import app from './app.js';
import { env } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';

let server;
let isShuttingDown = false;

async function shutdown(signal, exitCode = 0) {
  if (isShuttingDown) return;
  isShuttingDown = true;

  console.log(`\n[server] Received ${signal}. Starting graceful shutdown...`);

  const forceExitTimer = setTimeout(() => {
    console.error('[server] Forced shutdown after timeout.');
    process.exit(1);
  }, 10_000);
  forceExitTimer.unref();

  try {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
      console.log('[server] HTTP server closed.');
    }

    await disconnectDatabase();
    clearTimeout(forceExitTimer);
    process.exit(exitCode);
  } catch (err) {
    console.error('[server] Error during shutdown:', err.message);
    process.exit(1);
  }
}

process.on('uncaughtException', (err) => {
  console.error('[fatal] Uncaught Exception:', err.message);
  shutdown('uncaughtException', 1);
});

process.on('unhandledRejection', (reason) => {
  const message = reason instanceof Error ? reason.message : String(reason);
  console.error('[fatal] Unhandled Rejection:', message);
  shutdown('unhandledRejection', 1);
});

process.on('SIGINT', () => shutdown('SIGINT', 0));
process.on('SIGTERM', () => shutdown('SIGTERM', 0));

async function bootstrap() {
  await connectDatabase();

  server = http.createServer(app);

  server.listen(env.port, () => {
    console.log(
      `[server] Running in ${env.nodeEnv} mode on http://localhost:${env.port}`
    );
    console.log(`[server] Health endpoint: http://localhost:${env.port}/api/v1/health`);
  });
}

bootstrap();
