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
exports.AuthService = void 0;
const user_model_1 = __importDefault(require("../models/user.model"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const referral_service_1 = require("./referral.service");
const saltRounds = 10;
const referralService = new referral_service_1.ReferralService();
// Demo users (for testing without database)
const DEMO_USERS = [
    { email: 'demo@example.com', username: 'demo', password: 'demo123' },
    { email: 'test@example.com', username: 'test', password: 'test123' },
    { email: 'admin@example.com', username: 'admin', password: 'admin123' }
];
class AuthService {
    register(email, password, username, referralCode) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const existingUser = yield user_model_1.default.findOne({ $or: [{ email }, { username }] });
                if (existingUser) {
                    throw new Error('User already exists');
                }
                const hashedPassword = yield bcryptjs_1.default.hash(password, saltRounds);
                const newReferralCode = referralService.generateReferralCode(username, '');
                const newUser = new user_model_1.default({
                    email,
                    username,
                    password: hashedPassword,
                    referralCode: newReferralCode,
                    referredBy: referralCode || null
                });
                return yield newUser.save();
            }
            catch (error) {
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
        });
    }
    login(email, password) {
        return __awaiter(this, void 0, void 0, function* () {
            // Demo user check (no database needed) - support both email and username
            const demoUser = DEMO_USERS.find(u => (u.email === email || u.username === email) && u.password === password);
            if (demoUser) {
                const token = jsonwebtoken_1.default.sign({ id: 'demo_user', email: demoUser.email }, process.env.JWT_SECRET || 'your_jwt_secret', { expiresIn: '7d' });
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
                const user = yield user_model_1.default.findOne({ $or: [{ email }, { username: email }] });
                if (!user) {
                    throw new Error('User not found');
                }
                const isMatch = yield bcryptjs_1.default.compare(password, user.password);
                if (!isMatch) {
                    throw new Error('Invalid credentials');
                }
                const token = jsonwebtoken_1.default.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || 'your_jwt_secret', { expiresIn: '7d' });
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
            }
            catch (error) {
                if (error.message.includes('timeout') || error.message.includes('connect')) {
                    // Database offline - return demo fallback
                    throw new Error('Database offline. Iltimos demo users ishlatka: demo@example.com / demo123');
                }
                throw error;
            }
        });
    }
    logout(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            // Token-based authentication uchun logout frontenddda handle qilinadi
            return { message: 'Logged out successfully' };
        });
    }
    getUserById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield user_model_1.default.findById(id);
        });
    }
}
exports.AuthService = AuthService;
