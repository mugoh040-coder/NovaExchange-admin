import { Schema, model } from 'mongoose';

const withdrawSchema = new Schema({
    userId: { type: String, required: true },
    amount: { type: Number, required: true },
    walletAddress: { type: String, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    createdAt: { type: Date, default: Date.now },
    processedAt: { type: Date }
});

const Withdraw = model('Withdraw', withdrawSchema);
export default Withdraw;
