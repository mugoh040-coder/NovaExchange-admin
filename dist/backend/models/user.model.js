"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    referralCode: {
        type: String,
        unique: true
    },
    referredBy: {
        type: String
    },
    balance: {
        type: Number,
        default: 0
    },
    totalSpent: {
        type: Number,
        default: 0
    },
    level: {
        type: Number,
        default: 1,
        min: 1,
        max: 6
    },
    tasksCompleted: {
        type: Number,
        default: 0
    },
    referralEarnings: {
        type: Number,
        default: 0
    },
    level1Referrals: {
        type: Number,
        default: 0
    },
    level2Referrals: {
        type: Number,
        default: 0
    },
    level3Referrals: {
        type: Number,
        default: 0
    },
    level4Referrals: {
        type: Number,
        default: 0
    },
    level5Referrals: {
        type: Number,
        default: 0
    },
    level6Referrals: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
const User = (0, mongoose_1.model)('User', userSchema);
exports.default = User;
