import { Router } from 'express';
import { checkHealth, checkDbHealth } from './health.controller.js';

const router = Router();

router.get('/', checkHealth);
router.get('/db', checkDbHealth);

export default router;
