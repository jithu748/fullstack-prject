import express from 'express';
import { getPlatformAnalytics, getAllUsers } from '../controllers/admin.controller.js';
import { protect, adminCheck } from '../middleware/auth.middleware.js';

const router = express.Router();

// Strict Admin Gatekeeping via Role Middleware chaining
router.use(protect, adminCheck);

router.get('/analytics', getPlatformAnalytics);
router.get('/users', getAllUsers);

export default router;
