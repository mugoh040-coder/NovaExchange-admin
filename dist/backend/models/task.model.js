"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const taskSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    level: {
        type: Number,
        required: true,
        min: 1,
        max: 6,
    },
    reward: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
    link: { type: String, required: false },
    imageUrl: { type: String, required: false },
    videoUrl: { type: String, required: false },
    extraText: { type: String, required: false }
});
const Task = (0, mongoose_1.model)('Task', taskSchema);
exports.default = Task;
