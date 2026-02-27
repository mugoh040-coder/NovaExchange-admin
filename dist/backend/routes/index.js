"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = __importDefault(require("../controllers/auth.controller"));
const admin_controller_1 = __importDefault(require("../controllers/admin.controller"));
const tasks_controller_1 = __importDefault(require("../controllers/tasks.controller"));
const packages_controller_1 = __importDefault(require("../controllers/packages.controller"));
const payments_controller_1 = __importDefault(require("../controllers/payments.controller"));
const notice_controller_1 = __importDefault(require("../controllers/notice.controller"));
const router = (0, express_1.Router)();
// Auth routes
router.get('/auth/profile/:userId', auth_controller_1.default.getProfile);
router.post('/auth/wallet/:userId', auth_controller_1.default.updateWalletAddress);
router.post('/auth/login', auth_controller_1.default.login);
router.post('/auth/register', auth_controller_1.default.register);
router.post('/auth/logout', auth_controller_1.default.logout);
// Admin routes
router.get('/admin/users', admin_controller_1.default.getUsers);
router.get('/admin/users/:userId', admin_controller_1.default.getUserById);
router.post('/admin/users', admin_controller_1.default.createUser);
router.delete('/admin/users/:userId', admin_controller_1.default.deleteUser);
router.get('/admin/stats', admin_controller_1.default.getUserStats);
router.get('/admin/tasks', admin_controller_1.default.manageTasks);
router.put('/admin/tasks/:taskId', admin_controller_1.default.updateTask);
// Referral routes
router.get('/referral/stats/:userId', admin_controller_1.default.getReferralStats);
router.get('/referral/tree/:referralCode', admin_controller_1.default.getReferralTree);
// Task routes
router.get('/tasks', tasks_controller_1.default.getTasks);
router.post('/tasks', tasks_controller_1.default.createTask);
router.put('/tasks/:id', tasks_controller_1.default.updateTask);
router.delete('/tasks/:id', tasks_controller_1.default.deleteTask);
// Package routes
router.get('/packages', packages_controller_1.default.getPackages);
router.post('/packages', packages_controller_1.default.createPackage);
router.get('/packages/:id', packages_controller_1.default.getPackageDetails);
// Payment routes
router.post('/payments/purchase', payments_controller_1.default.purchasePackage);
router.get('/payments/history/:userId', payments_controller_1.default.getTransactionHistory);
router.get('/payments/summary/:userId', payments_controller_1.default.getUserSpendingSummary);
router.post('/payments/withdraw', payments_controller_1.default.createWithdrawRequest);
// Notice board routes
router.get('/notices', notice_controller_1.default.getAll);
router.post('/notices', notice_controller_1.default.create);
router.delete('/notices/:id', notice_controller_1.default.delete);
exports.default = router;
