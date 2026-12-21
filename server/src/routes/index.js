import { Router } from 'express';
import { env } from '../config/env.js';
import healthRoutes from '../modules/health/health.routes.js';
import aiRoutes from '../modules/ai/ai.routes.js';
import adminRoutes from '../modules/admin/admin.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/ai', aiRoutes);

// Local-only dev admin routes — disabled automatically outside development
if (env.isDevelopment) {
  router.use('/admin', adminRoutes);
}

export default router;
