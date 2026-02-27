import React, { useEffect, useState } from 'react';
import PackageCard from '../components/PackageCard';
import { fetchPackages } from '../services/packageService';

const PackagesPage = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadPackages = async () => {
            try {
                const data = await fetchPackages();
                setPackages(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadPackages();
    }, []);

    if (loading) {
        return <div>Loading packages...</div>;
    }

    if (error) {
        return <div>Error loading packages: {error}</div>;
    }

    return (
        <div>
            <h1>GACHA Packages</h1>
            <div className="packages-grid">
                {packages.map((pkg) => (
                    <PackageCard key={pkg.id} package={pkg} />
                ))}
            </div>
        </div>
    );
};

export default PackagesPage;