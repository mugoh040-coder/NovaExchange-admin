import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const WalletActions = () => {
    const handleWithdraw = () => {
        // Logic for withdrawing funds
    };
    const handleBuy = () => {
        // Logic for purchasing a package
    };
    return (_jsxs("div", { className: "wallet-actions", children: [_jsx("button", { onClick: handleWithdraw, className: "withdraw-button", children: "Withdraw" }), _jsx("button", { onClick: handleBuy, className: "buy-button", children: "Buy Package" })] }));
};
export default WalletActions;
