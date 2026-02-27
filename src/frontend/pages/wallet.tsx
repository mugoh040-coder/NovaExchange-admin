import React, { useEffect, useState } from 'react';
import WalletActions from '../components/WalletActions';
import CryptoRates from '../components/CryptoRates';

interface WalletSummary {
    totalSpent: number;
    currentBalance: number;
    referralEarnings: number;
    totalTransactions: number;
    transactions: any[];
}

const WalletPage: React.FC = () => {
    const [summary, setSummary] = useState<WalletSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchWalletSummary = async () => {
            try {
                const userId = localStorage.getItem('userId');
                if (!userId) {
                    setError('Foydalanuvchi topilmadi');
                    return;
                }

                const response = await fetch(`/api/payments/summary/${userId}`);
                if (!response.ok) throw new Error('Failed to fetch wallet summary');
                const data = await response.json();
                setSummary(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchWalletSummary();
    }, []);

    if (loading) return <div>Yuklanmoqda...</div>;
    if (error) return <div>Xato: {error}</div>;

    return (
        <div className="wallet-container">
            <h1>Sizning Hisob Juzhnoma</h1>

            {summary && (
                <div className="wallet-summary">
                    <div className="summary-card">
                        <h3>Joriy Balans</h3>
                        <p className="amount">${summary.currentBalance.toFixed(2)} USDT</p>
                    </div>

                    <div className="summary-card">
                        <h3>Jami Sarflangan</h3>
                        <p className="amount spent">${summary.totalSpent.toFixed(2)} USDT</p>
                    </div>

                    <div className="summary-card">
                        <h3>Referral Daromad</h3>
                        <p className="amount earnings">${summary.referralEarnings.toFixed(2)} USDT</p>
                    </div>

                    <div className="summary-card">
                        <h3>Tranzaksiyalar</h3>
                        <p className="amount">{summary.totalTransactions}</p>
                    </div>
                </div>
            )}

            <WalletActions />
            <CryptoRates />

            {summary && summary.transactions.length > 0 && (
                <div className="transaction-history">
                    <h2>Tranzaksiya Tarixi</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Paket</th>
                                <th>Summa</th>
                                <th>Sana</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {summary.transactions.map((tx) => (
                                <tr key={tx._id}>
                                    <td>{tx.packageId?.name || 'N/A'}</td>
                                    <td>${tx.amount.toFixed(2)}</td>
                                    <td>{new Date(tx.transactionDate).toLocaleDateString('uz-UZ')}</td>
                                    <td>
                                        <span className={`status ${tx.status}`}>
                                            {tx.status === 'completed' ? '✓ Tugallangan' : tx.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default WalletPage;