import React, { useEffect, useState } from 'react';

const CryptoRates: React.FC = () => {
    const [cryptoRates, setCryptoRates] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchCryptoRates = async () => {
            try {
                const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,litecoin&vs_currencies=usd');
                const data = await response.json();
                setCryptoRates(data);
            } catch (error) {
                console.error('Error fetching crypto rates:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCryptoRates();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Current Cryptocurrency Rates</h2>
            <ul>
                {Object.entries(cryptoRates).map(([key, value]) => (
                    <li key={key}>
                        {key.charAt(0).toUpperCase() + key.slice(1)}: ${value.usd}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CryptoRates;