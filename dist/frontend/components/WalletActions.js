"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const WalletActions = () => {
    const handleWithdraw = () => {
        // Logic for withdrawing funds
    };
    const handleBuy = () => {
        // Logic for purchasing a package
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "wallet-actions", children: [(0, jsx_runtime_1.jsx)("button", { onClick: handleWithdraw, className: "withdraw-button", children: "Withdraw" }), (0, jsx_runtime_1.jsx)("button", { onClick: handleBuy, className: "buy-button", children: "Buy Package" })] }));
};
exports.default = WalletActions;
