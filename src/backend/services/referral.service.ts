import User from '../models/user.model';
import Transaction from '../models/transaction.model';

interface ReferralCommission {
    level1: number;   // 10%
    level2: number;   // 5%
    level3: number;   // 3%
    level4: number;   // 2%
    level5: number;   // 1%
    level6: number;   // 0.5%
}

const COMMISSION_RATES: ReferralCommission = {
    level1: 0.10,
    level2: 0.05,
    level3: 0.03,
    level4: 0.02,
    level5: 0.01,
    level6: 0.005
};

export class ReferralService {
    /**
     * Referral hierarchy bo'ylab komissiya hisoblash va tarqatish
     */
    async processReferralCommissions(userId: string, amount: number) {
        try {
            const user = await User.findById(userId);
            if (!user || !user.referredBy) {
                return { success: true, message: 'No referrer' };
            }

            const referralEarnings: any = {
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
                const referrer = await User.findOne({ referralCode: currentRefId });
                
                if (!referrer) break;

                const commissionRate = COMMISSION_RATES[`level${level}` as keyof ReferralCommission];
                const commission = amount * commissionRate;

                // Referrer balansiga qo'shgan
                referrer.balance += commission;
                referrer.referralEarnings += commission;

                // Level savdosi oshgagen
                const levelKey = (`level${level}Referrals`) as any;
                (referrer[levelKey] as any) = ((referrer[levelKey] as any) || 0) + 1;

                await referrer.save();

                referralEarnings[`level${level}`] = commission;
                currentRefId = referrer.referredBy;
                level++;
            }

            return {
                success: true,
                earnings: referralEarnings,
                totalEarnings: Object.values(referralEarnings).reduce((a: any, b: any) => (a as number) + (b as number), 0)
            };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    }

    /**
     * Foydalanuvchining referral statistikasini olish
     */
    async getReferralStats(userId: string) {
        try {
            const user = await User.findById(userId);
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
                totalReferrals:
                    (user.level1Referrals || 0) +
                    (user.level2Referrals || 0) +
                    (user.level3Referrals || 0) +
                    (user.level4Referrals || 0) +
                    (user.level5Referrals || 0) +
                    (user.level6Referrals || 0)
            };

            return stats;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    /**
     * Referral hierarchy tree ni olish
     */
    async getReferralTree(referralCode: string) {
        try {
            const referrer = await User.findOne({ referralCode });
            if (!referrer) {
                throw new Error('Referrer not found');
            }

            const tree = {
                id: referrer._id,
                username: referrer.username,
                email: referrer.email,
                referralCode: referrer.referralCode,
                totalEarnings: referrer.referralEarnings,
                directReferrals: await User.countDocuments({ referredBy: referrer.referralCode }),
                children: await this.getChildren(referrer.referralCode)
            };

            return tree;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    private async getChildren(referralCode: string) {
        const children = await User.find({ referredBy: referralCode });
        const childrenWithStats = await Promise.all(
            children.map(async (child: any) => ({
                id: child._id,
                username: child.username,
                email: child.email,
                referralCode: child.referralCode,
                balance: child.balance,
                totalSpent: child.totalSpent,
                referralEarnings: child.referralEarnings,
                children: await this.getChildren(child.referralCode)
            }))
        );
        return childrenWithStats;
    }

    /**
     * Referral kodi yaratish
     */
    generateReferralCode(username: string, id: string): string {
        const timestamp = Date.now().toString(36);
        const randomStr = Math.random().toString(36).substr(2, 5);
        return `${username.toUpperCase()}_${timestamp}_${randomStr}`.substring(0, 20);
    }
}
