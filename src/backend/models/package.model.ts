import { Schema, model } from 'mongoose';

const packageSchema = new Schema({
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
    adminWalletAddress: {0xdee6b2eF878E72a05E5006391FFB06aF20781514
        type: String,
        required: false,
        default: '',
    },
}, { timestamps: true });

const Package = model('Package', packageSchema);

export default Package;