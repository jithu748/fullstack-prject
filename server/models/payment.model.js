import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        planId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Plan',
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        paymentStatus: {
            type: String,
            enum: ['SUCCESS', 'FAILED', 'PENDING'],
            default: 'SUCCESS', // For simulation purposes
        },
        paymentDate: {
            type: Date,
            default: Date.now,
        },
        transactionId: {
            type: String,
            required: true,
            unique: true,
            // Automatically generate a fake transaction hash ID
            default: () => 'TXN_' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        },
    },
    { timestamps: true }
);

export default mongoose.model('Payment', paymentSchema);
