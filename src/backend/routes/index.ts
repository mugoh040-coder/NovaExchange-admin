import { Router } from 'express';
import authController from '../controllers/auth.controller';
import adminController from '../controllers/admin.controller';
import tasksController from '../controllers/tasks.controller';
import packagesController from '../controllers/packages.controller';
import paymentsController from '../controllers/payments.controller';
import noticeController from '../controllers/notice.controller';

const router = Router();

// Auth routes
router.get('/auth/profile/:userId', authController.getProfile);
router.post('/auth/wallet/:userId', authController.updateWalletAddress);
router.post('/auth/login', authController.login);
router.post('/auth/register', authController.register);
router.post('/auth/logout', authController.logout);

// Admin routes
router.get('/admin/users', adminController.getUsers);
router.get('/admin/users/:userId', adminController.getUserById);
router.post('/admin/users', adminController.createUser);
router.delete('/admin/users/:userId', adminController.deleteUser);
router.get('/admin/stats', adminController.getUserStats);
router.get('/admin/tasks', adminController.manageTasks);
router.put('/admin/tasks/:taskId', adminController.updateTask);

// Referral routes
router.get('/referral/stats/:userId', adminController.getReferralStats);
router.get('/referral/tree/:referralCode', adminController.getReferralTree);

// Task routes
router.get('/tasks', tasksController.getTasks);
router.post('/tasks', tasksController.createTask);
router.put('/tasks/:id', tasksController.updateTask);
router.delete('/tasks/:id', tasksController.deleteTask);

// Package routes
router.get('/packages', packagesController.getPackages);
router.post('/packages', packagesController.createPackage);
router.get('/packages/:id', packagesController.getPackageDetails);

// Payment routes
router.post('/payments/purchase', paymentsController.purchasePackage);
router.get('/payments/history/:userId', paymentsController.getTransactionHistory);
router.get('/payments/summary/:userId', paymentsController.getUserSpendingSummary);
router.post('/payments/withdraw', paymentsController.createWithdrawRequest);

// Notice board routes
router.get('/notices', noticeController.getAll);
router.post('/notices', noticeController.create);
router.delete('/notices/:id', noticeController.delete);

export default router;