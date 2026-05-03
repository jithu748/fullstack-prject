import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// Create Sequelize instance
const sequelize = new Sequelize(
    process.env.SQL_DB_NAME || 'ticketbook',   // your project DB
    process.env.SQL_USER || 'root',
    process.env.SQL_PASSWORD || 'Jitendra@8008',
    {
        host: process.env.SQL_HOST || 'localhost',
        port: process.env.SQL_PORT || 3306,
        dialect: 'mysql',
        logging: false, // change to console.log if you want SQL logs

        pool: {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000,
        },

        define: {
            timestamps: false, // disable createdAt & updatedAt
        }
    }
);

// Test DB connection
export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ MySQL Connected Successfully');
    } catch (error) {
        console.error('❌ Unable to connect to database:', error.message);
        process.exit(1);
    }
};

export default sequelize;