import { Router } from 'express';
import healthRoutes from '../modules/health/health.routes.js';
import aiRoutes from '../modules/ai/ai.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/ai', aiRoutes);

export default router;
