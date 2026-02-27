import { Request, Response } from 'express';
import User from '../models/user.model';
import Task from '../models/task.model';
import adminService from '../services/admin.service';
import { ReferralService } from '../services/referral.service';

const referralService = new ReferralService();

class AdminController {
    public async getUsers(req: Request, res: Response) {
        try {
            const users = await User.find().select('-password');
            res.status(200).json(users);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving users', error: error.message });
        }
    }

    public async getUserById(req: Request, res: Response) {
        try {
            const { userId } = req.params;
            const user = await User.findById(userId).select('-password');
            if (!user) {
                res.status(404).json({ message: 'User not found' });
                return;
            }
            res.status(200).json(user);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving user', error: error.message });
        }
    }

    public async createUser(req: Request, res: Response) {
        try {
            const { username, email, password } = req.body;
            const newUser = new User({ username, email, password });
            await newUser.save();
            res.status(201).json(newUser);
        } catch (error: any) {
            res.status(500).json({ message: 'Error creating user', error: error.message });
        }
    }

    public async deleteUser(req: Request, res: Response) {
        try {
            const { userId } = req.params;
            await User.findByIdAndDelete(userId);
            res.status(204).send();
        } catch (error: any) {
            res.status(500).json({ message: 'Error deleting user', error: error.message });
        }
    }

    public async manageUsers(req: Request, res: Response) {
        try {
            const users = await adminService.getAllUsers();
            res.status(200).json(users);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving users', error: error.message });
        }
    }

    public async manageTasks(req: Request, res: Response) {
        try {
            const tasks = await adminService.getAllTasks();
            res.status(200).json(tasks);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving tasks', error: error.message });
        }
    }

    public async updateTask(req: Request, res: Response) {
        try {
            const { taskId } = req.params;
            const updatedTask = await adminService.updateTask(taskId, req.body);
            res.status(200).json(updatedTask);
        } catch (error: any) {
            res.status(500).json({ message: 'Error updating task', error: error.message });
        }
    }

    public async getCryptoRates(req: Request, res: Response) {
        try {
            const rates = await adminService.getCryptoRates();
            res.status(200).json(rates);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving crypto rates', error: error.message });
        }
    }

    public async getUserStats(req: Request, res: Response) {
        try {
            const totalUsers = await User.countDocuments();
            const totalSpent = await User.aggregate([
                { $group: { _id: null, total: { $sum: '$totalSpent' } } }
            ]);
            const activeUsers = await User.countDocuments({ balance: { $gt: 0 } });
            res.status(200).json({
                totalUsers,
                totalSpent: totalSpent[0]?.total || 0,
                activeUsers
            });
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving stats', error: error.message });
        }
    }

    public async getReferralStats(req: Request, res: Response) {
        try {
            const { userId } = req.params;
            const stats = await referralService.getReferralStats(userId);
            res.status(200).json(stats);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving referral stats', error: error.message });
        }
    }

    public async getReferralTree(req: Request, res: Response) {
        try {
            const { referralCode } = req.params;
            const tree = await referralService.getReferralTree(referralCode);
            res.status(200).json(tree);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving referral tree', error: error.message });
        }
    }
}

export default new AdminController();