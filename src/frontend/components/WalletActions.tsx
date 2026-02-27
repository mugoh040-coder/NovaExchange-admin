import React from 'react';

const WalletActions: React.FC = () => {
    const handleWithdraw = () => {
        // Logic for withdrawing funds
    };

    const handleBuy = () => {
        // Logic for purchasing a package
    };

    return (
        <div className="wallet-actions">
            <button onClick={handleWithdraw} className="withdraw-button">
                Withdraw
            </button>
            <button onClick={handleBuy} className="buy-button">
                Buy Package
            </button>
        </div>
    );
};

export default WalletActions;