import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Sequelize } from 'sequelize';

dotenv.config();

import sequelize, { connectDB } from './config/database.sql.js';
// Import SQL models so Sequelize registers them before sync
import './models/sql/User.sql.model.js';

import authRoutes from './routes/auth.route.js';
import userRoutes from './routes/user.route.js';
import planRoutes from './routes/plan.route.js';
import adminRoutes from './routes/admin.route.js';
import { notFound, errorHandler } from './middleware/error.middleware.js';

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:5175',
        'http://127.0.0.1:5173',
    ],
    credentials: true
}));

// Internal Routes Mounting
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/admin', adminRoutes);

// Health Check Route
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'active', message: 'API is running successfully' });
});

// Setup Fallback & Generic Error Handlers
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// ── Auto-create DB if not exists, then connect & sync ───────────────────────
const initMySQL = async () => {
    try {
        // Step 1: Connect without specifying a DB to create it if missing
        const tempSeq = new Sequelize(
            '',
            process.env.SQL_USER || 'root',
            process.env.SQL_PASSWORD || '',
            {
                host: process.env.SQL_HOST || 'localhost',
                port: process.env.SQL_PORT || 3306,
                dialect: 'mysql',
                logging: false,
            }
        );
        const dbName = process.env.SQL_DB_NAME || 'ticketbook';
        await tempSeq.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
        await tempSeq.close();

        // Step 2: Authenticate with the actual DB
        await connectDB();

        // Step 3: Sync all models (creates/alters tables)
        await sequelize.sync({ alter: true });
        console.log('✅ SQL tables synced (users table ready)');
    } catch (err) {
        console.error('❌ MySQL init failed:', err.message);
    }
};

// ── Connect to MongoDB (for Plans & Payments) ───────────────────────────────
const initMongoDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/membership_engine');
        console.log('✅ Connected to MongoDB');
    } catch (err) {
        console.error('❌ MongoDB connection failed:', err.message);
    }
};

// ── Start Everything ─────────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

initMySQL();
initMongoDB();
