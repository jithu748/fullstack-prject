import User from '../models/sql/User.sql.model.js';
import Payment from '../models/payment.model.js';
import { Op } from 'sequelize';

// @desc    Get dashboard analytics overview
// @route   GET /api/admin/analytics
// @access  Private/Admin
export const getPlatformAnalytics = async (req, res) => {
    try {
        const now = new Date();

        // Total users count (SQL)
        const totalUsers = await User.count({ where: { role: 'user' } });

        // Active vs Expired (SQL)
        const activeUsers = await User.count({
            where: {
                role: 'user',
                subscriptionExpiryDate: { [Op.gt]: now },
            },
        });

        const expiredUsers = await User.count({
            where: {
                role: 'user',
                subscriptionExpiryDate: { [Op.lte]: now },
            },
        });

        // Subscription tier distribution (SQL GROUP BY)
        const tierRows = await User.findAll({
            where: { role: 'user' },
            attributes: [
                'subscriptionTier',
                [User.sequelize.fn('COUNT', User.sequelize.col('id')), 'count'],
            ],
            group: ['subscriptionTier'],
            raw: true,
        });

        const tierDistribution = tierRows.map((row) => ({
            _id: row.subscriptionTier,
            count: parseInt(row.count, 10),
        }));

        // Total simulated revenue (MongoDB Payments)
        const revenueStats = await Payment.aggregate([
            { $match: { paymentStatus: 'SUCCESS' } },
            { $group: { _id: null, totalRevenue: { $sum: '$amount' } } },
        ]);

        res.json({
            totalUsers,
            activeUsers,
            expiredUsers,
            tierDistribution,
            totalRevenue: revenueStats.length > 0 ? revenueStats[0].totalRevenue : 0,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users list
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            order: [['createdAt', 'DESC']],
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
