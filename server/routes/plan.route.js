import express from 'express';
import { getPlans, seedPlans } from '../controllers/plan.controller.js';
import { protect, adminCheck } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', getPlans);
router.post('/seed', protect, adminCheck, seedPlans);

export default router;
