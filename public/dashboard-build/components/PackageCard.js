import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const PackageCard = ({ title, price, description, imageUrl, onBuy, onWithdraw }) => {
    return (_jsxs("div", { className: "package-card", children: [_jsx("img", { src: imageUrl, alt: title, className: "package-image" }), _jsx("h3", { className: "package-title", children: title }), _jsxs("p", { className: "package-price", children: [price, " USDT"] }), _jsx("p", { className: "package-description", children: description }), _jsxs("div", { className: "package-actions", children: [_jsx("button", { onClick: onBuy, className: "buy-button", children: "Buy" }), _jsx("button", { onClick: onWithdraw, className: "withdraw-button", children: "Withdraw" })] })] }));
};
export default PackageCard;
