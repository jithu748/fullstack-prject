import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Plan from './models/plan.model.js';

dotenv.config();

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Atlas Connected');

        await Plan.deleteMany();

        const defaultPlans = [
            { name: 'Free', price: 0, durationInDays: 36500, features: ['Basic Access', 'Community Support'] },
            { name: 'Silver', price: 199, durationInDays: 30, features: ['Basic Access', 'Standard Features', 'Email Support'] },
            { name: 'Gold', price: 399, durationInDays: 30, features: ['All Silver Features', 'Premium Content', 'Priority Support'] },
            { name: 'Platinum', price: 799, durationInDays: 30, features: ['All Gold Features', 'Analytics Dashboard', '24/7 Phone Support'] },
        ];

        await Plan.insertMany(defaultPlans);
        console.log('Atlas Database Seeded Successfully with Base Plans!');
        process.exit(0);
    } catch (error) {
        console.error('Seeding Error:', error);
        process.exit(1);
    }
};

seedDB();
