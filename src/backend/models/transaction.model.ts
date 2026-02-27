import { Schema, model } from 'mongoose';

const transactionSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    packageId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: 'Package'
    },
    amount: {
        type: Number,
        required: true
    },
    transactionDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'pending'
    },
    referralEarnings: {
        type: Number,
        default: 0
    },
    referralLevels: {
        type: Object,
        default: { level1: 0, level2: 0, level3: 0, level4: 0, level5: 0, level6: 0 }
    }
});

const Transaction = model('Transaction', transactionSchema);

export default Transaction;