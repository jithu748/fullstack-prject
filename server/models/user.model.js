import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user',
        },
        subscriptionTier: {
            type: String,
            enum: ['Free', 'Silver', 'Gold', 'Platinum'],
            default: 'Free',
        },
        subscriptionStartDate: {
            type: Date,
            default: Date.now,
        },
        subscriptionExpiryDate: {
            type: Date,
            // Default expiry for Free plan is set far into the future (e.g., 100 years)
            default: () => new Date(new Date().setFullYear(new Date().getFullYear() + 100)),
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model('User', userSchema);
