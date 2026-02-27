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
require("../styles/globals.css");
const UsersPage = () => {
    const [users, setUsers] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)(null);
    const [searchQuery, setSearchQuery] = (0, react_1.useState)('');
    (0, react_1.useEffect)(() => {
        const fetchUsers = () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const response = yield fetch('/api/admin/users');
                if (!response.ok)
                    throw new Error('Failed to fetch users');
                const data = yield response.json();
                setUsers(data);
            }
            catch (err) {
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        });
        fetchUsers();
    }, []);
    const filteredUsers = users.filter((user) => user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()));
    if (loading)
        return (0, jsx_runtime_1.jsx)("div", { className: "loading", children: "Yuklanmoqda..." });
    if (error)
        return (0, jsx_runtime_1.jsxs)("div", { className: "error", children: ["Xato: ", error] });
    return ((0, jsx_runtime_1.jsxs)("div", { className: "users-container", children: [(0, jsx_runtime_1.jsx)("h1", { children: "Foydalanuvchilar Ro'yhati" }), (0, jsx_runtime_1.jsxs)("p", { className: "user-count", children: ["Jami: ", filteredUsers.length, " / ", users.length, " foydalanuvchi"] }), (0, jsx_runtime_1.jsx)("div", { className: "search-box", children: (0, jsx_runtime_1.jsx)("input", { type: "text", placeholder: "Qidirish (foydalanuvchi yoki email)...", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value) }) }), (0, jsx_runtime_1.jsx)("div", { className: "users-table-wrapper", children: (0, jsx_runtime_1.jsxs)("table", { className: "users-table", children: [(0, jsx_runtime_1.jsx)("thead", { children: (0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("th", { children: "Foydalanuvchi" }), (0, jsx_runtime_1.jsx)("th", { children: "Email" }), (0, jsx_runtime_1.jsx)("th", { children: "Balans (USDT)" }), (0, jsx_runtime_1.jsx)("th", { children: "Sarflangan" }), (0, jsx_runtime_1.jsx)("th", { children: "Referral Daromad" }), (0, jsx_runtime_1.jsx)("th", { children: "Daraja" }), (0, jsx_runtime_1.jsx)("th", { children: "Qaydnoma" })] }) }), (0, jsx_runtime_1.jsx)("tbody", { children: filteredUsers.length > 0 ? (filteredUsers.map((user) => ((0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("td", { children: user.username }), (0, jsx_runtime_1.jsx)("td", { children: user.email }), (0, jsx_runtime_1.jsxs)("td", { className: "balance", children: ["$", user.balance.toFixed(2)] }), (0, jsx_runtime_1.jsxs)("td", { className: "spent", children: ["$", user.totalSpent.toFixed(2)] }), (0, jsx_runtime_1.jsxs)("td", { className: "earnings", children: ["$", user.referralEarnings.toFixed(2)] }), (0, jsx_runtime_1.jsx)("td", { className: "level", children: user.level }), (0, jsx_runtime_1.jsx)("td", { className: "date", children: new Date(user.createdAt).toLocaleDateString('uz-UZ') })] }, user._id)))) : ((0, jsx_runtime_1.jsx)("tr", { children: (0, jsx_runtime_1.jsx)("td", { colSpan: 7, className: "no-data", children: "Foydalanuvchi topilmadi" }) })) })] }) })] }));
};
exports.default = UsersPage;
