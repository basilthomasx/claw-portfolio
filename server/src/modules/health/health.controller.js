import { asyncHandler } from '../../utils/asyncHandler.js';
import { getSystemHealth, getDatabaseHealth } from './health.service.js';

export const checkHealth = asyncHandler(async (_req, res) => {
  const health = await getSystemHealth();
  res.status(200).json({
    success: true,
    data: health,
  });
});

export const checkDbHealth = asyncHandler(async (_req, res) => {
  const dbHealth = await getDatabaseHealth();
  const statusCode = dbHealth.database === 'connected' ? 200 : 503;

  res.status(statusCode).json({
    success: dbHealth.database === 'connected',
    data: dbHealth,
  });
});
