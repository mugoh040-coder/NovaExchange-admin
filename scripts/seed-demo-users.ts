import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

// User Schema (same as in models)
const UserSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    balance: { type: Number, default: 1000 },
    totalSpent: { type: Number, default: 0 },
    referralEarnings: { type: Number, default: 0 },
    referralCode: String,
    referredBy: String,
    level: { type: Number, default: 1 },
    level1Referrals: { type: Number, default: 0 },
    level2Referrals: { type: Number, default: 0 },
    level3Referrals: { type: Number, default: 0 },
    level4Referrals: { type: Number, default: 0 },
    level5Referrals: { type: Number, default: 0 },
    level6Referrals: { type: Number, default: 0 },
    tasksCompleted: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);

async function seedDemoUsers() {
    try {
        await mongoose.connect(process.env.DB_URI || 'mongodb://localhost:27017/crypto-referral');
        
        // Delete existing demo users
        await User.deleteMany({ username: { $in: ['demo', 'test', 'admin'] } });

        // Create demo users
        const demoUsers = [
            {
                username: 'demo',
                email: 'demo@example.com',
                password: await bcryptjs.hash('demo123', 10),
                balance: 5000,
                referralCode: 'DEMO001'
            },
            {
                username: 'test',
                email: 'test@example.com',
                password: await bcryptjs.hash('test123', 10),
                balance: 3000,
                referralCode: 'TEST001'
            },
            {
                username: 'admin',
                email: 'admin@example.com',
                password: await bcryptjs.hash('admin123', 10),
                balance: 10000,
                referralCode: 'ADMIN001'
            }
        ];

        await User.insertMany(demoUsers);
        console.log('✅ Demo users created successfully!');
        console.log('\nDemo Users:');
        console.log('1. Username: demo, Password: demo123');
        console.log('2. Username: test, Password: test123');
        console.log('3. Username: admin, Password: admin123');
        
        await mongoose.connection.close();
    } catch (error) {
        console.error('❌ Error seeding demo users:', error);
        process.exit(1);
    }
}

seedDemoUsers();
