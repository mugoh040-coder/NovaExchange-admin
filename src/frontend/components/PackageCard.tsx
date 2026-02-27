import React from 'react';

interface PackageCardProps {
    title: string;
    price: number;
    description: string;
    imageUrl: string;
    onBuy: () => void;
    onWithdraw: () => void;
}

const PackageCard: React.FC<PackageCardProps> = ({ title, price, description, imageUrl, onBuy, onWithdraw }) => {
    return (
        <div className="package-card">
            <img src={imageUrl} alt={title} className="package-image" />
            <h3 className="package-title">{title}</h3>
            <p className="package-price">{price} USDT</p>
            <p className="package-description">{description}</p>
            <div className="package-actions">
                <button onClick={onBuy} className="buy-button">Buy</button>
                <button onClick={onWithdraw} className="withdraw-button">Withdraw</button>
            </div>
        </div>
    );
};

export default PackageCard;