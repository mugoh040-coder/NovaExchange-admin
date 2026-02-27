import { Schema, model } from 'mongoose';

const noticeSchema = new Schema({
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    createdBy: { type: String, required: true }, // admin username or id
    pinned: { type: Boolean, default: false }
});

const Notice = model('Notice', noticeSchema);
export default Notice;
