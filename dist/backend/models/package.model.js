"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const packageSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    dailyReward: {
        type: Number,
        required: true,
    },
    level: {
        type: Number,
        required: true,
        min: 1,
        max: 6,
    },
    description: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String,
        required: false,
    },
    videoUrl: {
        type: String,
        required: false,
    },
    adminWalletAddress: {
        type: String,
        required: false,
        default: '',
    },
}, { timestamps: true });
const Package = (0, mongoose_1.model)('Package', packageSchema);
exports.default = Package;
