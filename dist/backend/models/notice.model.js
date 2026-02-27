"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const noticeSchema = new mongoose_1.Schema({
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    createdBy: { type: String, required: true }, // admin username or id
    pinned: { type: Boolean, default: false }
});
const Notice = (0, mongoose_1.model)('Notice', noticeSchema);
exports.default = Notice;
