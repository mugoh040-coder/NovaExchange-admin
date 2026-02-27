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
const transaction_model_1 = __importDefault(require("../models/transaction.model"));
const package_model_1 = __importDefault(require("../models/package.model"));
const user_model_1 = __importDefault(require("../models/user.model"));
const withdraw_model_1 = __importDefault(require("../models/withdraw.model"));
const referral_service_1 = require("../services/referral.service");
const referralService = new referral_service_1.ReferralService();
class PaymentsController {
    purchasePackage(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { userId, packageId } = req.body;
            try {
                const user = yield user_model_1.default.findById(userId);
                const gachaPackage = yield package_model_1.default.findById(packageId);
                if (!user || !gachaPackage) {
                    res.status(404).json({ message: 'User or package not found' });
                    return;
                }
                if (user.balance < gachaPackage.price) {
                    res.status(400).json({ message: 'Insufficient balance' });
                    return;
                }
                user.balance -= gachaPackage.price;
                user.totalSpent += gachaPackage.price;
                yield user.save();
                // Referral komissiya hisoblash
                const referralResult = yield referralService.processReferralCommissions(userId, gachaPackage.price);
                const transaction = new transaction_model_1.default({
                    userId: user._id,
                    packageId: gachaPackage._id,
                    amount: gachaPackage.price,
                    status: 'completed',
                    referralEarnings: referralResult.totalEarnings || 0,
                    referralLevels: referralResult.earnings || {}
                });
                yield transaction.save();
                res.status(200).json({
                    message: 'Package purchased successfully',
                    transaction,
                    referralEarnings: referralResult
                });
            }
            catch (error) {
                res.status(500).json({ message: 'Error processing payment', error: error.message });
            }
        });
    }
    getTransactionHistory(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { userId } = req.params;
            try {
                const transactions = yield transaction_model_1.default.find({ userId }).populate('packageId');
                res.status(200).json(transactions);
            }
            catch (error) {
                res.status(500).json({ message: 'Error fetching transaction history', error: error.message });
            }
        });
    }
    getUserSpendingSummary(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { userId } = req.params;
            try {
                const user = yield user_model_1.default.findById(userId);
                if (!user) {
                    res.status(404).json({ message: 'User not found' });
                    return;
                }
                const transactions = yield transaction_model_1.default.find({ userId, status: 'completed' });
                const summary = {
                    totalSpent: user.totalSpent,
                    currentBalance: user.balance,
                    referralEarnings: user.referralEarnings,
                    totalTransactions: transactions.length,
                    transactions: transactions
                };
                res.status(200).json(summary);
            }
            catch (error) {
                res.status(500).json({ message: 'Error fetching spending summary', error: error.message });
            }
        });
    }
    createWithdrawRequest(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { userId, amount, walletAddress } = req.body;
            try {
                const user = yield user_model_1.default.findById(userId);
                if (!user) {
                    res.status(404).json({ message: 'User not found' });
                    return;
                }
                if (!amount || amount <= 0) {
                    res.status(400).json({ message: 'Invalid amount' });
                    return;
                }
                if (user.balance < amount) {
                    res.status(400).json({ message: 'Insufficient balance' });
                    return;
                }
                const withdraw = new withdraw_model_1.default({
                    userId: String(user._id),
                    amount,
                    walletAddress
                });
                yield withdraw.save();
                res.status(201).json({ message: 'Withdraw request created', withdraw });
            }
            catch (error) {
                res.status(500).json({ message: 'Error creating withdraw request', error: error.message });
            }
        });
    }
}
exports.default = new PaymentsController();
