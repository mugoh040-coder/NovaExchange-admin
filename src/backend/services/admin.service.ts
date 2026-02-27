import User from '../models/user.model';
import Task from '../models/task.model';
import Package from '../models/package.model';
import Transaction from '../models/transaction.model';

class AdminService {
    async getAllUsers() {
        return await User.find();
    }

    async getUserById(userId: string) {
        return await User.findById(userId);
    }

    async updateUser(userId: string, updateData: any) {
        return await User.findByIdAndUpdate(userId, updateData, { new: true });
    }

    async deleteUser(userId: string) {
        return await User.findByIdAndDelete(userId);
    }

    async getAllTasks() {
        return await Task.find();
    }

    async getTaskById(taskId: string) {
        return await Task.findById(taskId);
    }

    async updateTask(taskId: string, updateData: any) {
        return await Task.findByIdAndUpdate(taskId, updateData, { new: true });
    }

    async deleteTask(taskId: string) {
        return await Task.findByIdAndDelete(taskId);
    }

    async getAllPackages() {
        return await Package.find();
    }

    async getPackageById(packageId: string) {
        return await Package.findById(packageId);
    }

    async updatePackage(packageId: string, updateData: any) {
        return await Package.findByIdAndUpdate(packageId, updateData, { new: true });
    }

    async deletePackage(packageId: string) {
        return await Package.findByIdAndDelete(packageId);
    }

    async getAllTransactions() {
        return await Transaction.find();
    }

    async getTransactionById(transactionId: string) {
        return await Transaction.findById(transactionId);
    }

    async deleteTransaction(transactionId: string) {
        return await Transaction.findByIdAndDelete(transactionId);
    }

    async getCryptoRates() {
        // Dummy crypto rates (keyin real API bilan almash)
        return {
            USDT: 1.0,
            BTC: 45000,
            ETH: 2500,
            BNB: 350
        };
    }
}

export default new AdminService();