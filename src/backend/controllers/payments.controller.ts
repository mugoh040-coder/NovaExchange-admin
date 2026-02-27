import { Request, Response } from 'express';
import Transaction from '../models/transaction.model';
import Package from '../models/package.model';
import User from '../models/user.model';
import Withdraw from '../models/withdraw.model';
import { ReferralService } from '../services/referral.service';

const referralService = new ReferralService();

class PaymentsController {
    public async purchasePackage(req: Request, res: Response): Promise<void> {
        const { userId, packageId } = req.body;

        try {
            const user = await User.findById(userId);
            const gachaPackage = await Package.findById(packageId);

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
            await user.save();

            // Referral komissiya hisoblash
            const referralResult = await referralService.processReferralCommissions(
                userId,
                gachaPackage.price
            );

            const transaction = new Transaction({
                userId: user._id,
                packageId: gachaPackage._id,
                amount: gachaPackage.price,
                status: 'completed',
                referralEarnings: referralResult.totalEarnings || 0,
                referralLevels: referralResult.earnings || {}
            });

            await transaction.save();

            res.status(200).json({
                message: 'Package purchased successfully',
                transaction,
                referralEarnings: referralResult
            });
        } catch (error: any) {
            res.status(500).json({ message: 'Error processing payment', error: error.message });
        }
    }

    public async getTransactionHistory(req: Request, res: Response): Promise<void> {
        const { userId } = req.params;

        try {
            const transactions = await Transaction.find({ userId }).populate('packageId');
            res.status(200).json(transactions);
        } catch (error: any) {
            res.status(500).json({ message: 'Error fetching transaction history', error: error.message });
        }
    }

    public async getUserSpendingSummary(req: Request, res: Response): Promise<void> {
        const { userId } = req.params;

        try {
            const user = await User.findById(userId);
            if (!user) {
                res.status(404).json({ message: 'User not found' });
                return;
            }

            const transactions = await Transaction.find({ userId, status: 'completed' });
            const summary = {
                totalSpent: user.totalSpent,
                currentBalance: user.balance,
                referralEarnings: user.referralEarnings,
                totalTransactions: transactions.length,
                transactions: transactions
            };

            res.status(200).json(summary);
        } catch (error: any) {
            res.status(500).json({ message: 'Error fetching spending summary', error: error.message });
        }
    }

    public async createWithdrawRequest(req: Request, res: Response): Promise<void> {
        const { userId, amount, walletAddress } = req.body;

        try {
            const user = await User.findById(userId);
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

            const withdraw = new Withdraw({
                userId: String(user._id),
                amount,
                walletAddress
            });

            await withdraw.save();

            res.status(201).json({ message: 'Withdraw request created', withdraw });
        } catch (error: any) {
            res.status(500).json({ message: 'Error creating withdraw request', error: error.message });
        }
    }
}

export default new PaymentsController();