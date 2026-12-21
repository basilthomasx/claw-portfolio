import { asyncHandler } from '../../utils/asyncHandler.js';
import {
  checkAiHealth,
  getEvaluationRoles,
  evaluatePortfolio,
} from './ai.service.js';

export const getAiHealth = asyncHandler(async (_req, res) => {
  const health = await checkAiHealth();
  const statusCode = health.status === 'up' ? 200 : 503;

  res.status(statusCode).json({
    success: health.status === 'up',
    data: {
      aiService: health.status,
      ...(health.mode && { mode: health.mode }),
      timestamp: new Date().toISOString(),
    },
  });
});

export const listEvaluationRoles = asyncHandler(async (_req, res) => {
  const data = await getEvaluationRoles();

  res.status(200).json({
    success: true,
    data,
  });
});

export const evaluate = asyncHandler(async (req, res) => {
  const { targetRole, jobDescription } = req.body;
  const result = await evaluatePortfolio({ targetRole, jobDescription });

  res.status(200).json({
    success: true,
    data: result,
  });
});
