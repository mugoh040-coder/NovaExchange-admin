import React, { useEffect, useState } from 'react';

interface ReferralStats {
    referralCode: string;
    totalEarnings: number;
    level1Count: number;
    level2Count: number;
    level3Count: number;
    level4Count: number;
    level5Count: number;
    level6Count: number;
    totalReferrals: number;
}

interface ReferralTree {
    id: string;
    username: string;
    referralCode: string;
    balance: number;
    totalSpent: number;
    referralEarnings: number;
    directReferrals: number;
    children: any[];
}

const COMMISSION_INFO = [
    { level: 1, rate: '10%', description: 'Birinchi darajali referrallar' },
    { level: 2, rate: '5%', description: 'Ikkinchi darajali referrallar' },
    { level: 3, rate: '3%', description: 'Uchinchi darajali referrallar' },
    { level: 4, rate: '2%', description: 'To\'rtinchi darajali referrallar' },
    { level: 5, rate: '1%', description: 'Beshinchi darajali referrallar' },
    { level: 6, rate: '0.5%', description: 'Oltinchi darajali referrallar' }
];

const ReferralPage: React.FC = () => {
    const [stats, setStats] = useState<ReferralStats | null>(null);
    const [tree, setTree] = useState<ReferralTree | null>(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const fetchReferralStats = async () => {
            try {
                const userId = localStorage.getItem('userId');
                if (!userId) return;

                // Stats fetch (keyin API qo'shiladi)
                setStats({
                    referralCode: 'REF_' + Math.random().toString(36).substr(2, 9),
                    totalEarnings: 0,
                    level1Count: 0,
                    level2Count: 0,
                    level3Count: 0,
                    level4Count: 0,
                    level5Count: 0,
                    level6Count: 0,
                    totalReferrals: 0
                });
            } catch (error) {
                console.error('Error fetching referral stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchReferralStats();
    }, []);

    const copyReferralCode = () => {
        if (stats?.referralCode) {
            navigator.clipboard.writeText(stats.referralCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (loading) return <div>Yuklanmoqda...</div>;

    return (
        <div className="referral-container">
            <h1>Referral Tizimi - 6 Darajali</h1>

            {/* Referral Code Section */}
            {stats && (
                <div className="referral-code-section">
                    <h2>Sizning Referral Kodingiz</h2>
                    <div className="code-box">
                        <input type="text" value={stats.referralCode} readOnly />
                        <button onClick={copyReferralCode}>
                            {copied ? '✓ Nusxalandi' : 'Nusxalash'}
                        </button>
                    </div>
                    <p>Bu kodni boshqalarga ulashib, ularning haraqatlaridan komissiya oling!</p>
                </div>
            )}

            {/* Commission Structure */}
            <div className="commission-structure">
                <h2>Komissiya Tuzilishi</h2>
                <div className="commission-grid">
                    {COMMISSION_INFO.map((item) => (
                        <div key={item.level} className="commission-card">
                            <h3>Daraja {item.level}</h3>
                            <div className="rate">{item.rate}</div>
                            <p>{item.description}</p>
                            <div className="count">
                                {stats && stats[`level${item.level}Count` as keyof ReferralStats]} referral
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Statistics */}
            {stats && (
                <div className="referral-stats">
                    <h2>Sizning Statistika</h2>
                    <div className="stats-grid">
                        <div className="stat">
                            <span>Jami Daromad</span>
                            <strong>${stats.totalEarnings.toFixed(2)}</strong>
                        </div>
                        <div className="stat">
                            <span>Jami Referrallar</span>
                            <strong>{stats.totalReferrals}</strong>
                        </div>
                        <div className="stat">
                            <span>1-Daraja</span>
                            <strong>{stats.level1Count}</strong>
                        </div>
                        <div className="stat">
                            <span>2-Daraja</span>
                            <strong>{stats.level2Count}</strong>
                        </div>
                        <div className="stat">
                            <span>3-Daraja</span>
                            <strong>{stats.level3Count}</strong>
                        </div>
                        <div className="stat">
                            <span>4-Daraja</span>
                            <strong>{stats.level4Count}</strong>
                        </div>
                        <div className="stat">
                            <span>5-Daraja</span>
                            <strong>{stats.level5Count}</strong>
                        </div>
                        <div className="stat">
                            <span>6-Daraja</span>
                            <strong>{stats.level6Count}</strong>
                        </div>
                    </div>
                </div>
            )}

            {/* How it Works */}
            <div className="how-it-works">
                <h2>Bu Qanday Ishlaydi?</h2>
                <ol>
                    <li>Sizning referral kodingizni boshqalarga ulashing</li>
                    <li>Ular bu kod bilan ro'yxatdan o'tganda, ular sizning 1-darajali referrallari bo'ladi</li>
                    <li>Ular paket sotib olganda, siz 10% komissiya olasiz</li>
                    <li>Ularning referrallari (2-daraja) sizga 5% komissiya beradi</li>
                    <li>Bu jarayon 6-darajagacha davom etadi</li>
                </ol>
            </div>
        </div>
    );
};

export default ReferralPage;
