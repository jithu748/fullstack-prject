import jwt from 'jsonwebtoken';
import User from '../models/sql/User.sql.model.js';

export const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // Decode token
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');

            // Bind SQL user to req object without the password
            req.user = await User.findByPk(decoded.id, {
                attributes: { exclude: ['password'] },
            });

            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

export const adminCheck = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Not authorized as an admin' });
    }
};

export const tierCheck = (requiredTiers) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        // Check expiry
        const now = new Date();
        if (new Date(req.user.subscriptionExpiryDate) < now) {
            return res.status(403).json({
                message: 'Subscription Expired. Please renew to access premium features.',
            });
        }

        if (requiredTiers.includes(req.user.subscriptionTier)) {
            next();
        } else {
            res.status(403).json({
                message: `Access denied. Requires one of: ${requiredTiers.join(', ')} plan.`,
            });
        }
    };
};
