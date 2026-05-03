import mongoose from 'mongoose';

const planSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            enum: ['Free', 'Silver', 'Gold', 'Platinum'],
            unique: true,
        },
        price: {
            type: Number,
            required: true,
        },
        features: [
            {
                type: String,
            },
        ],
        durationInDays: {
            type: Number,
            required: true,
            default: 30, // Standard 30 days subscription tier length
        },
    },
    { timestamps: true }
);

export default mongoose.model('Plan', planSchema);
