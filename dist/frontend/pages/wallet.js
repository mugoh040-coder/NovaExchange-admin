"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const WalletActions_1 = __importDefault(require("../components/WalletActions"));
const CryptoRates_1 = __importDefault(require("../components/CryptoRates"));
const WalletPage = () => {
    const [summary, setSummary] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)(null);
    (0, react_1.useEffect)(() => {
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
        return (0, jsx_runtime_1.jsx)("div", { children: "Yuklanmoqda..." });
    if (error)
        return (0, jsx_runtime_1.jsxs)("div", { children: ["Xato: ", error] });
    return ((0, jsx_runtime_1.jsxs)("div", { className: "wallet-container", children: [(0, jsx_runtime_1.jsx)("h1", { children: "Sizning Hisob Juzhnoma" }), summary && ((0, jsx_runtime_1.jsxs)("div", { className: "wallet-summary", children: [(0, jsx_runtime_1.jsxs)("div", { className: "summary-card", children: [(0, jsx_runtime_1.jsx)("h3", { children: "Joriy Balans" }), (0, jsx_runtime_1.jsxs)("p", { className: "amount", children: ["$", summary.currentBalance.toFixed(2), " USDT"] })] }), (0, jsx_runtime_1.jsxs)("div", { className: "summary-card", children: [(0, jsx_runtime_1.jsx)("h3", { children: "Jami Sarflangan" }), (0, jsx_runtime_1.jsxs)("p", { className: "amount spent", children: ["$", summary.totalSpent.toFixed(2), " USDT"] })] }), (0, jsx_runtime_1.jsxs)("div", { className: "summary-card", children: [(0, jsx_runtime_1.jsx)("h3", { children: "Referral Daromad" }), (0, jsx_runtime_1.jsxs)("p", { className: "amount earnings", children: ["$", summary.referralEarnings.toFixed(2), " USDT"] })] }), (0, jsx_runtime_1.jsxs)("div", { className: "summary-card", children: [(0, jsx_runtime_1.jsx)("h3", { children: "Tranzaksiyalar" }), (0, jsx_runtime_1.jsx)("p", { className: "amount", children: summary.totalTransactions })] })] })), (0, jsx_runtime_1.jsx)(WalletActions_1.default, {}), (0, jsx_runtime_1.jsx)(CryptoRates_1.default, {}), summary && summary.transactions.length > 0 && ((0, jsx_runtime_1.jsxs)("div", { className: "transaction-history", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Tranzaksiya Tarixi" }), (0, jsx_runtime_1.jsxs)("table", { children: [(0, jsx_runtime_1.jsx)("thead", { children: (0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("th", { children: "Paket" }), (0, jsx_runtime_1.jsx)("th", { children: "Summa" }), (0, jsx_runtime_1.jsx)("th", { children: "Sana" }), (0, jsx_runtime_1.jsx)("th", { children: "Status" })] }) }), (0, jsx_runtime_1.jsx)("tbody", { children: summary.transactions.map((tx) => {
                                    var _a;
                                    return ((0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("td", { children: ((_a = tx.packageId) === null || _a === void 0 ? void 0 : _a.name) || 'N/A' }), (0, jsx_runtime_1.jsxs)("td", { children: ["$", tx.amount.toFixed(2)] }), (0, jsx_runtime_1.jsx)("td", { children: new Date(tx.transactionDate).toLocaleDateString('uz-UZ') }), (0, jsx_runtime_1.jsx)("td", { children: (0, jsx_runtime_1.jsx)("span", { className: `status ${tx.status}`, children: tx.status === 'completed' ? '✓ Tugallangan' : tx.status }) })] }, tx._id));
                                }) })] })] }))] }));
};
exports.default = WalletPage;
