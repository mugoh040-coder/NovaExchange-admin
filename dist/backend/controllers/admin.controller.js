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
const admin_service_1 = __importDefault(require("../services/admin.service"));
const referral_service_1 = require("../services/referral.service");
const referralService = new referral_service_1.ReferralService();
class AdminController {
    getUsers(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const users = yield user_model_1.default.find().select('-password');
                res.status(200).json(users);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving users', error: error.message });
            }
        });
    }
    getUserById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { userId } = req.params;
                const user = yield user_model_1.default.findById(userId).select('-password');
                if (!user) {
                    res.status(404).json({ message: 'User not found' });
                    return;
                }
                res.status(200).json(user);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving user', error: error.message });
            }
        });
    }
    createUser(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { username, email, password } = req.body;
                const newUser = new user_model_1.default({ username, email, password });
                yield newUser.save();
                res.status(201).json(newUser);
            }
            catch (error) {
                res.status(500).json({ message: 'Error creating user', error: error.message });
            }
        });
    }
    deleteUser(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { userId } = req.params;
                yield user_model_1.default.findByIdAndDelete(userId);
                res.status(204).send();
            }
            catch (error) {
                res.status(500).json({ message: 'Error deleting user', error: error.message });
            }
        });
    }
    manageUsers(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const users = yield admin_service_1.default.getAllUsers();
                res.status(200).json(users);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving users', error: error.message });
            }
        });
    }
    manageTasks(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const tasks = yield admin_service_1.default.getAllTasks();
                res.status(200).json(tasks);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving tasks', error: error.message });
            }
        });
    }
    updateTask(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { taskId } = req.params;
                const updatedTask = yield admin_service_1.default.updateTask(taskId, req.body);
                res.status(200).json(updatedTask);
            }
            catch (error) {
                res.status(500).json({ message: 'Error updating task', error: error.message });
            }
        });
    }
    getCryptoRates(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const rates = yield admin_service_1.default.getCryptoRates();
                res.status(200).json(rates);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving crypto rates', error: error.message });
            }
        });
    }
    getUserStats(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            try {
                const totalUsers = yield user_model_1.default.countDocuments();
                const totalSpent = yield user_model_1.default.aggregate([
                    { $group: { _id: null, total: { $sum: '$totalSpent' } } }
                ]);
                const activeUsers = yield user_model_1.default.countDocuments({ balance: { $gt: 0 } });
                res.status(200).json({
                    totalUsers,
                    totalSpent: ((_a = totalSpent[0]) === null || _a === void 0 ? void 0 : _a.total) || 0,
                    activeUsers
                });
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving stats', error: error.message });
            }
        });
    }
    getReferralStats(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { userId } = req.params;
                const stats = yield referralService.getReferralStats(userId);
                res.status(200).json(stats);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving referral stats', error: error.message });
            }
        });
    }
    getReferralTree(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { referralCode } = req.params;
                const tree = yield referralService.getReferralTree(referralCode);
                res.status(200).json(tree);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving referral tree', error: error.message });
            }
        });
    }
}
exports.default = new AdminController();
