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
const user_model_1 = __importDefault(require("../models/user.model"));
const task_model_1 = __importDefault(require("../models/task.model"));
const package_model_1 = __importDefault(require("../models/package.model"));
const transaction_model_1 = __importDefault(require("../models/transaction.model"));
class AdminService {
    getAllUsers() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_model_1.default.find();
        });
    }
    getUserById(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_model_1.default.findById(userId);
        });
    }
    updateUser(userId, updateData) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_model_1.default.findByIdAndUpdate(userId, updateData, { new: true });
        });
    }
    deleteUser(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_model_1.default.findByIdAndDelete(userId);
        });
    }
    getAllTasks() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield task_model_1.default.find();
        });
    }
    getTaskById(taskId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield task_model_1.default.findById(taskId);
        });
    }
    updateTask(taskId, updateData) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield task_model_1.default.findByIdAndUpdate(taskId, updateData, { new: true });
        });
    }
    deleteTask(taskId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield task_model_1.default.findByIdAndDelete(taskId);
        });
    }
    getAllPackages() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield package_model_1.default.find();
        });
    }
    getPackageById(packageId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield package_model_1.default.findById(packageId);
        });
    }
    updatePackage(packageId, updateData) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield package_model_1.default.findByIdAndUpdate(packageId, updateData, { new: true });
        });
    }
    deletePackage(packageId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield package_model_1.default.findByIdAndDelete(packageId);
        });
    }
    getAllTransactions() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield transaction_model_1.default.find();
        });
    }
    getTransactionById(transactionId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield transaction_model_1.default.findById(transactionId);
        });
    }
    deleteTransaction(transactionId) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield transaction_model_1.default.findByIdAndDelete(transactionId);
        });
    }
    getCryptoRates() {
        return __awaiter(this, void 0, void 0, function* () {
            // Dummy crypto rates (keyin real API bilan almash)
            return {
                USDT: 1.0,
                BTC: 45000,
                ETH: 2500,
                BNB: 350
            };
        });
    }
}
exports.default = new AdminService();
