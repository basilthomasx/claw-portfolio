import { Router } from 'express';
import { z } from 'zod';
import { validateRequest } from '../../middleware/validateRequest.js';
import {
  getAiHealth,
  listEvaluationRoles,
  evaluate,
} from './ai.controller.js';

const router = Router();

const evaluateSchema = {
  body: z.object({
    targetRole: z
      .string({ required_error: 'Target role is required' })
      .trim()
      .min(1, 'Target role cannot be empty')
      .max(120, 'Target role cannot exceed 120 characters'),
    jobDescription: z
      .string({ required_error: 'Job description is required' })
      .trim()
      .min(10, 'Job description is required (minimum 10 characters)')
      .max(3000, 'Job description cannot exceed 3000 characters'),
  }),
};

router.get('/health', getAiHealth);
router.get('/evaluate/roles', listEvaluationRoles);
router.post('/evaluate', validateRequest(evaluateSchema), evaluate);

export default router;
