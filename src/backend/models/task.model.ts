import { Schema, model } from 'mongoose';

const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    userId: {
        type: Schema.Types.ObjectId,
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

const Task = model('Task', taskSchema);

export default Task;