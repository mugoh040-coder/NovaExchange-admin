import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Package Schema
const PackageSchema = new mongoose.Schema({
    name: String,
    price: Number,
    dailyShare: Number,
    dailyReward: Number,
    level: Number,
    description: String,
    createdAt: { type: Date, default: Date.now }
});

const Package = mongoose.model('Package', PackageSchema);

async function seedPackages() {
    try {
        await mongoose.connect(process.env.DB_URI || 'mongodb://localhost:27017/crypto-referral');
        
        // Delete existing packages
        await Package.deleteMany({});

        // Create packages
        const packages = [
            {
                name: 'Starter Package',
                price: 25,
                dailyShare: 2.5,
                dailyReward: 0.025,
                level: 1,
                description: 'Boshlang\'ich paket - Kuniga $2.50 daromad'
            },
            {
                name: 'Silver Package',
                price: 100,
                dailyShare: 12.5,
                dailyReward: 0.125,
                level: 2,
                description: 'Kumush paket - Kuniga $12.50 daromad'
            },
            {
                name: 'Gold Package',
                price: 250,
                dailyShare: 35,
                dailyReward: 0.35,
                level: 3,
                description: 'Oltin paket - Kuniga $35 daromad'
            },
            {
                name: 'Platinum Package',
                price: 500,
                dailyShare: 75,
                dailyReward: 0.75,
                level: 4,
                description: 'Platinum paket - Kuniga $75 daromad'
            },
            {
                name: 'Diamond Package',
                price: 750,
                dailyShare: 125,
                dailyReward: 1.25,
                level: 5,
                description: 'Diamond paket - Kuniga $125 daromad'
            },
            {
                name: 'Elite Package',
                price: 990,
                dailyShare: 175,
                dailyReward: 1.75,
                level: 6,
                description: 'Elite paket - Kuniga $175 daromad'
            }
        ];

        await Package.insertMany(packages);
        console.log('✅ Packages seeded successfully!');
        console.log('\nCreated Packages:');
        packages.forEach((pkg, i) => {
            console.log(`${i + 1}. ${pkg.name} - $${pkg.price} (Kuniga: $${pkg.dailyShare})`);
        });
        
        await mongoose.connection.close();
    } catch (error) {
        console.error('❌ Error seeding packages:', error);
        process.exit(1);
    }
}

seedPackages();
