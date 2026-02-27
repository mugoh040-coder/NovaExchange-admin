var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import WalletActions from '../components/WalletActions';
import CryptoRates from '../components/CryptoRates';
const WalletPage = () => {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchWalletSummary = () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const userId = localStorage.getItem('userId');
                if (!userId) {
                    setError('Foydalanuvchi topilmadi');
                    return;
                }
                const response = yield fetch(`/api/payments/summary/${userId}`);
                if (!response.ok)
                    throw new Error('Failed to fetch wallet summary');
                const data = yield response.json();
                setSummary(data);
            }
            catch (err) {
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        });
        fetchWalletSummary();
    }, []);
    if (loading)
        return _jsx("div", { children: "Yuklanmoqda..." });
    if (error)
        return _jsxs("div", { children: ["Xato: ", error] });
    return (_jsxs("div", { className: "wallet-container", children: [_jsx("h1", { children: "Sizning Hisob Juzhnoma" }), summary && (_jsxs("div", { className: "wallet-summary", children: [_jsxs("div", { className: "summary-card", children: [_jsx("h3", { children: "Joriy Balans" }), _jsxs("p", { className: "amount", children: ["$", summary.currentBalance.toFixed(2), " USDT"] })] }), _jsxs("div", { className: "summary-card", children: [_jsx("h3", { children: "Jami Sarflangan" }), _jsxs("p", { className: "amount spent", children: ["$", summary.totalSpent.toFixed(2), " USDT"] })] }), _jsxs("div", { className: "summary-card", children: [_jsx("h3", { children: "Referral Daromad" }), _jsxs("p", { className: "amount earnings", children: ["$", summary.referralEarnings.toFixed(2), " USDT"] })] }), _jsxs("div", { className: "summary-card", children: [_jsx("h3", { children: "Tranzaksiyalar" }), _jsx("p", { className: "amount", children: summary.totalTransactions })] })] })), _jsx(WalletActions, {}), _jsx(CryptoRates, {}), summary && summary.transactions.length > 0 && (_jsxs("div", { className: "transaction-history", children: [_jsx("h2", { children: "Tranzaksiya Tarixi" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Paket" }), _jsx("th", { children: "Summa" }), _jsx("th", { children: "Sana" }), _jsx("th", { children: "Status" })] }) }), _jsx("tbody", { children: summary.transactions.map((tx) => {
                                    var _a;
                                    return (_jsxs("tr", { children: [_jsx("td", { children: ((_a = tx.packageId) === null || _a === void 0 ? void 0 : _a.name) || 'N/A' }), _jsxs("td", { children: ["$", tx.amount.toFixed(2)] }), _jsx("td", { children: new Date(tx.transactionDate).toLocaleDateString('uz-UZ') }), _jsx("td", { children: _jsx("span", { className: `status ${tx.status}`, children: tx.status === 'completed' ? '✓ Tugallangan' : tx.status }) })] }, tx._id));
                                }) })] })] }))] }));
};
export default WalletPage;
