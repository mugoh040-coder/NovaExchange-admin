"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const PackageCard = ({ title, price, description, imageUrl, onBuy, onWithdraw }) => {
    return ((0, jsx_runtime_1.jsxs)("div", { className: "package-card", children: [(0, jsx_runtime_1.jsx)("img", { src: imageUrl, alt: title, className: "package-image" }), (0, jsx_runtime_1.jsx)("h3", { className: "package-title", children: title }), (0, jsx_runtime_1.jsxs)("p", { className: "package-price", children: [price, " USDT"] }), (0, jsx_runtime_1.jsx)("p", { className: "package-description", children: description }), (0, jsx_runtime_1.jsxs)("div", { className: "package-actions", children: [(0, jsx_runtime_1.jsx)("button", { onClick: onBuy, className: "buy-button", children: "Buy" }), (0, jsx_runtime_1.jsx)("button", { onClick: onWithdraw, className: "withdraw-button", children: "Withdraw" })] })] }));
};
exports.default = PackageCard;
