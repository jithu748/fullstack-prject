import Plan from '../models/plan.model.js';

// @desc    Get all plans
// @route   GET /api/plans
// @access  Public
export const getPlans = async (req, res) => {
    try {
        const plans = await Plan.find({});
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Seed default plans
// @route   POST /api/plans/seed
// @access  Private/Admin
export const seedPlans = async (req, res) => {
    try {
        await Plan.deleteMany(); // Clear existing
        const defaultPlans = [
            { name: 'Free', price: 0, durationInDays: 36500, features: ['Basic Access', 'Community Support'] },
            { name: 'Silver', price: 199, durationInDays: 30, features: ['Basic Access', 'Standard Features', 'Email Support'] },
            { name: 'Gold', price: 399, durationInDays: 30, features: ['All Silver Features', 'Premium Content', 'Priority Support'] },
            { name: 'Platinum', price: 799, durationInDays: 30, features: ['All Gold Features', 'Analytics Dashboard', '24/7 Phone Support'] },
        ];

        const createdPlans = await Plan.insertMany(defaultPlans);
        res.status(201).json(createdPlans);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
