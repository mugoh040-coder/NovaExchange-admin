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
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const COMMISSION_INFO = [
    { level: 1, rate: '10%', description: 'Birinchi darajali referrallar' },
    { level: 2, rate: '5%', description: 'Ikkinchi darajali referrallar' },
    { level: 3, rate: '3%', description: 'Uchinchi darajali referrallar' },
    { level: 4, rate: '2%', description: 'To\'rtinchi darajali referrallar' },
    { level: 5, rate: '1%', description: 'Beshinchi darajali referrallar' },
    { level: 6, rate: '0.5%', description: 'Oltinchi darajali referrallar' }
];
const ReferralPage = () => {
    const [stats, setStats] = (0, react_1.useState)(null);
    const [tree, setTree] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [copied, setCopied] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        const fetchReferralStats = () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const userId = localStorage.getItem('userId');
                if (!userId)
                    return;
                // Stats fetch (keyin API qo'shiladi)
                setStats({
                    referralCode: 'REF_' + Math.random().toString(36).substr(2, 9),
                    totalEarnings: 0,
                    level1Count: 0,
                    level2Count: 0,
                    level3Count: 0,
                    level4Count: 0,
                    level5Count: 0,
                    level6Count: 0,
                    totalReferrals: 0
                });
            }
            catch (error) {
                console.error('Error fetching referral stats:', error);
            }
            finally {
                setLoading(false);
            }
        });
        fetchReferralStats();
    }, []);
    const copyReferralCode = () => {
        if (stats === null || stats === void 0 ? void 0 : stats.referralCode) {
            navigator.clipboard.writeText(stats.referralCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };
    if (loading)
        return (0, jsx_runtime_1.jsx)("div", { children: "Yuklanmoqda..." });
    return ((0, jsx_runtime_1.jsxs)("div", { className: "referral-container", children: [(0, jsx_runtime_1.jsx)("h1", { children: "Referral Tizimi - 6 Darajali" }), stats && ((0, jsx_runtime_1.jsxs)("div", { className: "referral-code-section", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Sizning Referral Kodingiz" }), (0, jsx_runtime_1.jsxs)("div", { className: "code-box", children: [(0, jsx_runtime_1.jsx)("input", { type: "text", value: stats.referralCode, readOnly: true }), (0, jsx_runtime_1.jsx)("button", { onClick: copyReferralCode, children: copied ? '✓ Nusxalandi' : 'Nusxalash' })] }), (0, jsx_runtime_1.jsx)("p", { children: "Bu kodni boshqalarga ulashib, ularning haraqatlaridan komissiya oling!" })] })), (0, jsx_runtime_1.jsxs)("div", { className: "commission-structure", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Komissiya Tuzilishi" }), (0, jsx_runtime_1.jsx)("div", { className: "commission-grid", children: COMMISSION_INFO.map((item) => ((0, jsx_runtime_1.jsxs)("div", { className: "commission-card", children: [(0, jsx_runtime_1.jsxs)("h3", { children: ["Daraja ", item.level] }), (0, jsx_runtime_1.jsx)("div", { className: "rate", children: item.rate }), (0, jsx_runtime_1.jsx)("p", { children: item.description }), (0, jsx_runtime_1.jsxs)("div", { className: "count", children: [stats && stats[`level${item.level}Count`], " referral"] })] }, item.level))) })] }), stats && ((0, jsx_runtime_1.jsxs)("div", { className: "referral-stats", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Sizning Statistika" }), (0, jsx_runtime_1.jsxs)("div", { className: "stats-grid", children: [(0, jsx_runtime_1.jsxs)("div", { className: "stat", children: [(0, jsx_runtime_1.jsx)("span", { children: "Jami Daromad" }), (0, jsx_runtime_1.jsxs)("strong", { children: ["$", stats.totalEarnings.toFixed(2)] })] }), (0, jsx_runtime_1.jsxs)("div", { className: "stat", children: [(0, jsx_runtime_1.jsx)("span", { children: "Jami Referrallar" }), (0, jsx_runtime_1.jsx)("strong", { children: stats.totalReferrals })] }), (0, jsx_runtime_1.jsxs)("div", { className: "stat", children: [(0, jsx_runtime_1.jsx)("span", { children: "1-Daraja" }), (0, jsx_runtime_1.jsx)("strong", { children: stats.level1Count })] }), (0, jsx_runtime_1.jsxs)("div", { className: "stat", children: [(0, jsx_runtime_1.jsx)("span", { children: "2-Daraja" }), (0, jsx_runtime_1.jsx)("strong", { children: stats.level2Count })] }), (0, jsx_runtime_1.jsxs)("div", { className: "stat", children: [(0, jsx_runtime_1.jsx)("span", { children: "3-Daraja" }), (0, jsx_runtime_1.jsx)("strong", { children: stats.level3Count })] }), (0, jsx_runtime_1.jsxs)("div", { className: "stat", children: [(0, jsx_runtime_1.jsx)("span", { children: "4-Daraja" }), (0, jsx_runtime_1.jsx)("strong", { children: stats.level4Count })] }), (0, jsx_runtime_1.jsxs)("div", { className: "stat", children: [(0, jsx_runtime_1.jsx)("span", { children: "5-Daraja" }), (0, jsx_runtime_1.jsx)("strong", { children: stats.level5Count })] }), (0, jsx_runtime_1.jsxs)("div", { className: "stat", children: [(0, jsx_runtime_1.jsx)("span", { children: "6-Daraja" }), (0, jsx_runtime_1.jsx)("strong", { children: stats.level6Count })] })] })] })), (0, jsx_runtime_1.jsxs)("div", { className: "how-it-works", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Bu Qanday Ishlaydi?" }), (0, jsx_runtime_1.jsxs)("ol", { children: [(0, jsx_runtime_1.jsx)("li", { children: "Sizning referral kodingizni boshqalarga ulashing" }), (0, jsx_runtime_1.jsx)("li", { children: "Ular bu kod bilan ro'yxatdan o'tganda, ular sizning 1-darajali referrallari bo'ladi" }), (0, jsx_runtime_1.jsx)("li", { children: "Ular paket sotib olganda, siz 10% komissiya olasiz" }), (0, jsx_runtime_1.jsx)("li", { children: "Ularning referrallari (2-daraja) sizga 5% komissiya beradi" }), (0, jsx_runtime_1.jsx)("li", { children: "Bu jarayon 6-darajagacha davom etadi" })] })] })] }));
};
exports.default = ReferralPage;
