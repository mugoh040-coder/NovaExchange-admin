import React, { useEffect, useState } from 'react';
import AdminPanel from '../../components/AdminPanel';
import { fetchCryptoRates } from '../../services/crypto.service';

const AdminPage = () => {
    const [cryptoRates, setCryptoRates] = useState([]);

    useEffect(() => {
        const getCryptoRates = async () => {
            const rates = await fetchCryptoRates();
            setCryptoRates(rates);
        };

        getCryptoRates();
    }, []);

    return (
        <div className="admin-page">
            <div className="admin-shell">
                <header className="admin-header">
                    <div className="admin-title-block">
                        <div className="admin-logo-mark">NX</div>
                        <div>
                            <h1>NovaExchange Admin</h1>
                            <p className="admin-subtitle">
                                Paketlar, e'lonlar va withdraw so'rovlarini boshqarish paneli.
                            </p>
                        </div>
                    </div>
                    <div className="admin-meta">
                        <span className="admin-badge">Real-time crypto kurslari</span>
                    </div>
                </header>

                <main className="admin-main">
                    <AdminPanel cryptoRates={cryptoRates} />
                </main>
            </div>
        </div>
    );
};

export default AdminPage;