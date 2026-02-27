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
import '../styles/globals.css';
const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    useEffect(() => {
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
        return _jsx("div", { className: "loading", children: "Yuklanmoqda..." });
    if (error)
        return _jsxs("div", { className: "error", children: ["Xato: ", error] });
    return (_jsxs("div", { className: "users-container", children: [_jsx("h1", { children: "Foydalanuvchilar Ro'yhati" }), _jsxs("p", { className: "user-count", children: ["Jami: ", filteredUsers.length, " / ", users.length, " foydalanuvchi"] }), _jsx("div", { className: "search-box", children: _jsx("input", { type: "text", placeholder: "Qidirish (foydalanuvchi yoki email)...", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value) }) }), _jsx("div", { className: "users-table-wrapper", children: _jsxs("table", { className: "users-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Foydalanuvchi" }), _jsx("th", { children: "Email" }), _jsx("th", { children: "Balans (USDT)" }), _jsx("th", { children: "Sarflangan" }), _jsx("th", { children: "Referral Daromad" }), _jsx("th", { children: "Daraja" }), _jsx("th", { children: "Qaydnoma" })] }) }), _jsx("tbody", { children: filteredUsers.length > 0 ? (filteredUsers.map((user) => (_jsxs("tr", { children: [_jsx("td", { children: user.username }), _jsx("td", { children: user.email }), _jsxs("td", { className: "balance", children: ["$", user.balance.toFixed(2)] }), _jsxs("td", { className: "spent", children: ["$", user.totalSpent.toFixed(2)] }), _jsxs("td", { className: "earnings", children: ["$", user.referralEarnings.toFixed(2)] }), _jsx("td", { className: "level", children: user.level }), _jsx("td", { className: "date", children: new Date(user.createdAt).toLocaleDateString('uz-UZ') })] }, user._id)))) : (_jsx("tr", { children: _jsx("td", { colSpan: 7, className: "no-data", children: "Foydalanuvchi topilmadi" }) })) })] }) })] }));
};
export default UsersPage;
