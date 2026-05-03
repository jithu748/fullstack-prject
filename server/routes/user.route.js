import express from 'express';
import { getUserProfile, subscribeToPlan, getSubscriptionHistory } from '../controllers/user.controller.js';
import { protect, tierCheck } from '../middleware/auth.middleware.js';

const router = express.Router();

// Base profile & basic history
router.get('/profile', protect, getUserProfile);
router.get('/history', protect, getSubscriptionHistory);

// Purchasing/Upgrading tier (simulation)
router.post('/subscribe', protect, subscribeToPlan);

// Example of a Tier-Protected Route (Bonus Logic Demonstration)
// Only users with Gold or Platinum active subscriptions can access this data
router.get('/premium-content', protect, tierCheck(['Gold', 'Platinum']), (req, res) => {
    res.json({ message: "Welcome to the exclusive premium content module, unlocked via your Gold/Platinum subscription." });
});

export default router;
