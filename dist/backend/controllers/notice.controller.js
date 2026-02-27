"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const notice_model_1 = __importDefault(require("../models/notice.model"));
class NoticeController {
    getAll(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const notices = yield notice_model_1.default.find().sort({ pinned: -1, createdAt: -1 });
                res.json(notices);
            }
            catch (error) {
                res.status(500).json({ message: error.message });
            }
        });
    }
    create(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { message, createdBy, pinned } = req.body;
                const notice = new notice_model_1.default({ message, createdBy, pinned });
                yield notice.save();
                res.status(201).json(notice);
            }
            catch (error) {
                res.status(400).json({ message: error.message });
            }
        });
    }
    delete(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id } = req.params;
                yield notice_model_1.default.findByIdAndDelete(id);
                res.json({ message: 'Deleted' });
            }
            catch (error) {
                res.status(400).json({ message: error.message });
            }
        });
    }
}
exports.default = new NoticeController();
