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
exports.ReferralService = void 0;
const user_model_1 = __importDefault(require("../models/user.model"));
const COMMISSION_RATES = {
    level1: 0.10,
    level2: 0.05,
    level3: 0.03,
    level4: 0.02,
    level5: 0.01,
    level6: 0.005
};
class ReferralService {
    /**
     * Referral hierarchy bo'ylab komissiya hisoblash va tarqatish
     */
    processReferralCommissions(userId, amount) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const user = yield user_model_1.default.findById(userId);
                if (!user || !user.referredBy) {
                    return { success: true, message: 'No referrer' };
                }
                const referralEarnings = {
                    level1: 0,
                    level2: 0,
                    level3: 0,
                    level4: 0,
                    level5: 0,
                    level6: 0
                };
                let currentRefId = user.referredBy;
                let level = 1;
                // 6 darajali hierarchy bo'ylab ko'chgi
                while (currentRefId && level <= 6) {
                    const referrer = yield user_model_1.default.findOne({ referralCode: currentRefId });
                    if (!referrer)
                        break;
                    const commissionRate = COMMISSION_RATES[`level${level}`];
                    const commission = amount * commissionRate;
                    // Referrer balansiga qo'shgan
                    referrer.balance += commission;
                    referrer.referralEarnings += commission;
                    // Level savdosi oshgagen
                    const levelKey = (`level${level}Referrals`);
                    referrer[levelKey] = (referrer[levelKey] || 0) + 1;
                    yield referrer.save();
                    referralEarnings[`level${level}`] = commission;
                    currentRefId = referrer.referredBy;
                    level++;
                }
                return {
                    success: true,
                    earnings: referralEarnings,
                    totalEarnings: Object.values(referralEarnings).reduce((a, b) => a + b, 0)
                };
            }
            catch (error) {
                return { success: false, error: error.message };
            }
        });
    }
    /**
     * Foydalanuvchining referral statistikasini olish
     */
    getReferralStats(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const user = yield user_model_1.default.findById(userId);
                if (!user) {
                    throw new Error('User not found');
                }
                const stats = {
                    referralCode: user.referralCode,
                    totalEarnings: user.referralEarnings,
                    level1Count: user.level1Referrals || 0,
                    level2Count: user.level2Referrals || 0,
                    level3Count: user.level3Referrals || 0,
                    level4Count: user.level4Referrals || 0,
                    level5Count: user.level5Referrals || 0,
                    level6Count: user.level6Referrals || 0,
                    totalReferrals: (user.level1Referrals || 0) +
                        (user.level2Referrals || 0) +
                        (user.level3Referrals || 0) +
                        (user.level4Referrals || 0) +
                        (user.level5Referrals || 0) +
                        (user.level6Referrals || 0)
                };
                return stats;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    /**
     * Referral hierarchy tree ni olish
     */
    getReferralTree(referralCode) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const referrer = yield user_model_1.default.findOne({ referralCode });
                if (!referrer) {
                    throw new Error('Referrer not found');
                }
                const tree = {
                    id: referrer._id,
                    username: referrer.username,
                    email: referrer.email,
                    referralCode: referrer.referralCode,
                    totalEarnings: referrer.referralEarnings,
                    directReferrals: yield user_model_1.default.countDocuments({ referredBy: referrer.referralCode }),
                    children: yield this.getChildren(referrer.referralCode)
                };
                return tree;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    getChildren(referralCode) {
        return __awaiter(this, void 0, void 0, function* () {
            const children = yield user_model_1.default.find({ referredBy: referralCode });
            const childrenWithStats = yield Promise.all(children.map((child) => __awaiter(this, void 0, void 0, function* () {
                return ({
                    id: child._id,
                    username: child.username,
                    email: child.email,
                    referralCode: child.referralCode,
                    balance: child.balance,
                    totalSpent: child.totalSpent,
                    referralEarnings: child.referralEarnings,
                    children: yield this.getChildren(child.referralCode)
                });
            })));
            return childrenWithStats;
        });
    }
    /**
     * Referral kodi yaratish
     */
    generateReferralCode(username, id) {
        const timestamp = Date.now().toString(36);
        const randomStr = Math.random().toString(36).substr(2, 5);
        return `${username.toUpperCase()}_${timestamp}_${randomStr}`.substring(0, 20);
    }
}
exports.ReferralService = ReferralService;
