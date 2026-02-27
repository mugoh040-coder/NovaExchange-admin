export type User = {
    id: string;
    email: string;
    password: string;
    referralCode?: string;
    referredBy?: string;
    balance: number;
    level: number;
};

export type Task = {
    id: string;
    userId: string;
    description: string;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
};

export type Package = {
    id: string;
    name: string;
    price: number;
    dailyReward: number;
    levelRequirement: number;
    createdAt: Date;
    updatedAt: Date;
};

export type Transaction = {
    id: string;
    userId: string;
    packageId: string;
    amount: number;
    transactionDate: Date;
    status: 'pending' | 'completed' | 'failed';
};

export type CryptoRate = {
    currency: string;
    rate: number;
    updatedAt: Date;
};