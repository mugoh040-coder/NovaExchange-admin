import React from 'react';
import Header from '../components/Header';
import CryptoRates from '../components/CryptoRates';
import { Link } from 'react-router-dom';

const IndexPage: React.FC = () => {
    return (
        <div>
            <Header />
            <h1>Welcome to the Crypto Referral Platform</h1>
            <p>Join us and start earning rewards through our referral program!</p>
            <CryptoRates />
            <div>
                <h2>Available Packages</h2>
                <Link to="/packages">View Packages</Link>
            </div>
            <div>
                <h2>Your Tasks</h2>
                <Link to="/tasks">View Tasks</Link>
            </div>
            <div>
                <h2>Admin Panel</h2>
                <Link to="/admin">Go to Admin Panel</Link>
            </div>
        </div>
    );
};

export default IndexPage;