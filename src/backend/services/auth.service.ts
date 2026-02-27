import User from '../models/user.model';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ReferralService } from './referral.service';

const saltRounds = 10;
const referralService = new ReferralService();

// Demo users (for testing without database)
const DEMO_USERS = [
    { email: 'demo@example.com', username: 'demo', password: 'demo123' },
    { email: 'test@example.com', username: 'test', password: 'test123' },
    { email: 'admin@example.com', username: 'admin', password: 'admin123' }
];

export class AuthService {
    async register(email: string, password: string, username: string, referralCode?: string) {
        try {
            const existingUser = await User.findOne({ $or: [{ email }, { username }] });
            if (existingUser) {
                throw new Error('User already exists');
            }

            const hashedPassword = await bcrypt.hash(password, saltRounds);
            const newReferralCode = referralService.generateReferralCode(username, '');

            const newUser = new User({
                email,
                username,
                password: hashedPassword,
                referralCode: newReferralCode,
                referredBy: referralCode || null
            });

            return await newUser.save();
        } catch (error: any) {
            if (error.message.includes('timeout') || error.message.includes('connect')) {
                // Fallback: create demo user
                return {
                    _id: 'demo_' + Date.now(),
                    email,
                    username,
                    password: 'hashed',
                    referralCode: username + '_REF',
                    balance: 5000,
                    totalSpent: 0,
                    referralEarnings: 0
                };
            }
            throw error;
        }
    }

    async login(email: string, password: string) {
        // Demo user check (no database needed) - support both email and username
        const demoUser = DEMO_USERS.find(u => (u.email === email || u.username === email) && u.password === password);
        if (demoUser) {
            const token = jwt.sign(
                { id: 'demo_user', email: demoUser.email },
                process.env.JWT_SECRET || 'your_jwt_secret',
                { expiresIn: '7d' }
            );

            return { 
                token, 
                user: {
                    _id: 'demo_user_' + demoUser.username,
                    email: demoUser.email,
                    username: demoUser.username,
                    balance: 5000,
                    totalSpent: 0,
                    referralEarnings: 0,
                    referralCode: demoUser.username + '_REF',
                    level1Referrals: 0
                },
                userId: 'demo_user_' + demoUser.username
            };
        }

        try {
            const user = await User.findOne({ $or: [{ email }, { username: email }] });
            if (!user) {
                throw new Error('User not found');
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                throw new Error('Invalid credentials');
            }

            const token = jwt.sign(
                { id: user._id, email: user.email },
                process.env.JWT_SECRET || 'your_jwt_secret',
                { expiresIn: '7d' }
            );

            return { 
                token, 
                user: {
                    _id: user._id,
                    email: user.email,
                    username: user.username,
                    balance: user.balance || 5000,
                    totalSpent: user.totalSpent || 0,
                    referralEarnings: user.referralEarnings || 0,
                    referralCode: user.referralCode,
                    level1Referrals: user.level1Referrals || 0
                },
                userId: user._id
            };
        } catch (error: any) {
            if (error.message.includes('timeout') || error.message.includes('connect')) {
                // Database offline - return demo fallback
                throw new Error('Database offline. Iltimos demo users ishlatka: demo@example.com / demo123');
            }
            throw error;
        }
    }

    async logout(userId: string) {
        // Token-based authentication uchun logout frontenddda handle qilinadi
        return { message: 'Logged out successfully' };
    }

    async getUserById(id: string) {
        return await User.findById(id);
    }
}