import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.sql.js';

/**
 * SQL User Model (Sequelize / MySQL)
 * Stores all user details — replaces the Mongoose User model for auth & profile operations.
 */
const User = sequelize.define(
    'User',
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING(150),
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
            },
        },
        password: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        role: {
            type: DataTypes.ENUM('user', 'admin'),
            defaultValue: 'user',
        },
        subscriptionTier: {
            type: DataTypes.ENUM('Free', 'Silver', 'Gold', 'Platinum'),
            defaultValue: 'Free',
        },
        subscriptionStartDate: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
        subscriptionExpiryDate: {
            type: DataTypes.DATE,
            // Default: 100 years from now (Free plan never expires)
            defaultValue: () => {
                const d = new Date();
                d.setFullYear(d.getFullYear() + 100);
                return d;
            },
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
    },
    {
        tableName: 'users',
        timestamps: true,    // explicitly ON — overrides global timestamps:false
        underscored: false,
    }
);

export default User;
