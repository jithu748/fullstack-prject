import User from '../models/sql/User.sql.model.js';
import Plan from '../models/plan.model.js';
import Payment from '../models/payment.model.js';

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
export const getUserProfile = async (req, res) => {
    try {
        // req.user is already populated by auth middleware (SQL user, no password)
        const user = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password'] },
        });

        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Upgrade / Subscribe to a plan (Simulation)
// @route   POST /api/users/subscribe
// @access  Private
export const subscribeToPlan = async (req, res) => {
    try {
        const { planName } = req.body; // e.g., 'Gold'

        const plan = await Plan.findOne({ name: planName });
        if (!plan) {
            return res.status(404).json({ message: 'Plan not found' });
        }

        // 1. Simulate the Payment transaction success (MongoDB)
        const paymentRecord = await Payment.create({
            userId: req.user.id,       // SQL user id stored as reference
            planId: plan._id,
            amount: plan.price,
            paymentStatus: 'SUCCESS',
        });

        // 2. Calculate new Expiry Date based on plan duration
        const currentExpiry = new Date(req.user.subscriptionExpiryDate);
        const now = new Date();

        // If expired, start from today. If still active, extend from existing expiry.
        const baseDate = currentExpiry > now ? currentExpiry : now;
        const newExpiryDate = new Date(baseDate.setDate(baseDate.getDate() + plan.durationInDays));

        // 3. Update SQL User record
        await User.update(
            {
                subscriptionTier: plan.name,
                subscriptionStartDate: now,
                subscriptionExpiryDate: newExpiryDate,
                isActive: true,
            },
            { where: { id: req.user.id } }
        );

        const updatedUser = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password'] },
        });

        res.json({
            message: `Successfully upgraded to ${plan.name} Plan`,
            transactionId: paymentRecord.transactionId,
            user: updatedUser,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user subscription history
// @route   GET /api/users/history
// @access  Private
export const getSubscriptionHistory = async (req, res) => {
    try {
        // Payment records are still in MongoDB; filter by SQL user id (stored as string)
        const history = await Payment.find({ userId: String(req.user.id) })
            .populate('planId', 'name price')
            .sort({ createdAt: -1 });
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
