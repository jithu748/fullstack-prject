import jwt from 'jsonwebtoken';

export const generateToken = (userId, role) => {
    return jwt.sign({ id: userId, role }, process.env.JWT_SECRET || 'fallback_secret', {
        expiresIn: '30d',
    });
};
