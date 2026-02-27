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
ul >
;
div >
;
div >
;
;
_id ?  : string;
message: string;
createdBy ?  : string;
createdAt ?  : string;
pinned ?  : boolean;
const API_URL = '/api';
const AdminPanel = ({ cryptoRates }) => {
    const [packages, setPackages] = (0, react_1.useState)([]);
    const [notices, setNotices] = (0, react_1.useState)([]);
    const [noticeMessage, setNoticeMessage] = (0, react_1.useState)('');
    const [noticePinned, setNoticePinned] = (0, react_1.useState)(false);
    const [noticeStatus, setNoticeStatus] = (0, react_1.useState)('');
    const [withdraws, setWithdraws] = (0, react_1.useState)([]);
    // Load initial data
    (0, react_1.useEffect)(() => {
        loadPackages();
        loadNotices();
        loadWithdrawsLocal();
    }, []);
    const loadPackages = () => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_URL}/packages`);
            const AdminPanel = ({ cryptoRates }) => {
                // ...existing code...
                const [tasks, setTasks] = (0, react_1.useState)([]);
                const [taskForm, setTaskForm] = (0, react_1.useState)({ title: '', description: '', reward: '', link: '', imageUrl: '', videoUrl: '', extraText: '' });
                const [taskStatus, setTaskStatus] = (0, react_1.useState)('');
                const [users, setUsers] = (0, react_1.useState)([]);
                const [userStatus, setUserStatus] = (0, react_1.useState)('');
                (0, react_1.useEffect)(() => {
                    loadPackages();
                    loadNotices();
                    loadWithdrawsLocal();
                    loadTasks();
                    loadUsers();
                }, []);
                // ...existing code...
                // Withdraw status update (local demo)
                const updateWithdrawStatus = (idx, status) => {
                    setWithdraws(prev => {
                        const arr = [...prev];
                        arr[idx] = Object.assign(Object.assign({}, arr[idx]), { status });
                        localStorage.setItem('withdrawRequests', JSON.stringify(arr));
                        return arr;
                    });
                };
                // Task management
                const loadTasks = () => __awaiter(void 0, void 0, void 0, function* () {
                    try {
                        const res = yield fetch(`${API_URL}/tasks`);
                        const data = yield res.json();
                        setTasks(Array.isArray(data) ? data : []);
                    }
                    catch (_a) {
                        setTasks([]);
                    }
                });
                const handleTaskFormChange = (e) => {
                    setTaskForm(Object.assign(Object.assign({}, taskForm), { [e.target.name]: e.target.value }));
                };
                const handleCreateTask = () => __awaiter(void 0, void 0, void 0, function* () {
                    if (!taskForm.title.trim() || !taskForm.description.trim()) {
                        setTaskStatus('Sarlavha va tavsif majburiy');
                        return;
                    }
                    setTaskStatus('Yuborilmoqda...');
                    try {
                        const res = yield fetch(`${API_URL}/tasks`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(Object.assign(Object.assign({}, taskForm), { reward: Number(taskForm.reward) || 0 }))
                        });
                        if (res.ok) {
                            setTaskForm({ title: '', description: '', reward: '', link: '', imageUrl: '', videoUrl: '', extraText: '' });
                            setTaskStatus('Vazifa saqlandi');
                            loadTasks();
                        }
                        else {
                            throw new Error('fail');
                        }
                    }
                    catch (_a) {
                        setTaskStatus('Demo rejim: vazifa faqat shu brauzerda ko‘rinadi');
                        setTasks(prev => [
                            Object.assign(Object.assign({}, taskForm), { _id: `local-${Date.now()}` }),
                            ...prev
                        ]);
                        setTaskForm({ title: '', description: '', reward: '', link: '', imageUrl: '', videoUrl: '', extraText: '' });
                    }
                });
                const handleDeleteTask = (id) => __awaiter(void 0, void 0, void 0, function* () {
                    setTasks(prev => prev.filter(t => t._id !== id));
                    try {
                        yield fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
                    }
                    catch (_a) {
                        // demo
                    }
                });
                // User management
                const loadUsers = () => __awaiter(void 0, void 0, void 0, function* () {
                    try {
                        const res = yield fetch(`${API_URL}/admin/users`);
                        const data = yield res.json();
                        setUsers(Array.isArray(data) ? data : []);
                    }
                    catch (_a) {
                        setUsers([]);
                    }
                });
                return ((0, jsx_runtime_1.jsx)("div", { className: "admin-panel nova-admin-bg", children: (0, jsx_runtime_1.jsxs)("div", { className: "admin-panel-shell", children: [(0, jsx_runtime_1.jsxs)("div", { className: "admin-card", children: [(0, jsx_runtime_1.jsx)("h2", { children: "\uD83D\uDCB8 Withdraw so'rovlari" }), withdraws.length === 0 ? ((0, jsx_runtime_1.jsx)("p", { className: "admin-muted", children: "Hozircha withdraw so'rovlari yo'q" })) : ((0, jsx_runtime_1.jsxs)("table", { className: "admin-table", children: [(0, jsx_runtime_1.jsx)("thead", { children: (0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("th", { children: "Foydalanuvchi" }), (0, jsx_runtime_1.jsx)("th", { children: "Summasi" }), (0, jsx_runtime_1.jsx)("th", { children: "Hamyon" }), (0, jsx_runtime_1.jsx)("th", { children: "Sana" }), (0, jsx_runtime_1.jsx)("th", { children: "Status" }), (0, jsx_runtime_1.jsx)("th", { children: "Amal" })] }) }), (0, jsx_runtime_1.jsx)("tbody", { children: withdraws.map((w, i) => ((0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("td", { children: w.username }), (0, jsx_runtime_1.jsxs)("td", { children: ["$", w.amount] }), (0, jsx_runtime_1.jsx)("td", { children: w.wallet }), (0, jsx_runtime_1.jsx)("td", { children: new Date(w.createdAt).toLocaleString('uz-UZ') }), (0, jsx_runtime_1.jsx)("td", { children: (0, jsx_runtime_1.jsx)("span", { className: `admin-status admin-status-${w.status}`, children: w.status }) }), (0, jsx_runtime_1.jsxs)("td", { children: [(0, jsx_runtime_1.jsx)("button", { className: "btn-primary", style: { fontSize: 12, marginRight: 4 }, onClick: () => updateWithdrawStatus(i, 'approved'), children: "Tasdiqlash" }), (0, jsx_runtime_1.jsx)("button", { className: "btn-danger", style: { fontSize: 12 }, onClick: () => updateWithdrawStatus(i, 'rejected'), children: "Rad etish" })] })] }, i))) })] }))] }), (0, jsx_runtime_1.jsxs)("div", { className: "admin-card", children: [(0, jsx_runtime_1.jsx)("h2", { children: "\uD83D\uDCDD Vazifalar (tasks)" }), (0, jsx_runtime_1.jsxs)("div", { className: "admin-task-form", children: [(0, jsx_runtime_1.jsx)("input", { className: "input-field", name: "title", placeholder: "Sarlavha", value: taskForm.title, onChange: handleTaskFormChange }), (0, jsx_runtime_1.jsx)("textarea", { className: "input-field", name: "description", placeholder: "Tavsif", value: taskForm.description, onChange: handleTaskFormChange, rows: 2 }), (0, jsx_runtime_1.jsx)("input", { className: "input-field", name: "reward", placeholder: "Mukofot (USDT)", value: taskForm.reward, onChange: handleTaskFormChange }), (0, jsx_runtime_1.jsx)("input", { className: "input-field", name: "link", placeholder: "Link (ixtiyoriy)", value: taskForm.link, onChange: handleTaskFormChange }), (0, jsx_runtime_1.jsx)("input", { className: "input-field", name: "imageUrl", placeholder: "Rasm URL (ixtiyoriy)", value: taskForm.imageUrl, onChange: handleTaskFormChange }), (0, jsx_runtime_1.jsx)("input", { className: "input-field", name: "videoUrl", placeholder: "Video URL (ixtiyoriy)", value: taskForm.videoUrl, onChange: handleTaskFormChange }), (0, jsx_runtime_1.jsx)("textarea", { className: "input-field", name: "extraText", placeholder: "Qo\u2018shimcha matn (ixtiyoriy)", value: taskForm.extraText, onChange: handleTaskFormChange, rows: 2 }), (0, jsx_runtime_1.jsx)("button", { className: "btn-primary", onClick: handleCreateTask, children: "Vazifa yaratish" }), taskStatus && (0, jsx_runtime_1.jsx)("div", { className: "admin-muted", style: { marginTop: 8 }, children: taskStatus })] }), (0, jsx_runtime_1.jsx)("div", { className: "admin-task-list", children: tasks.map((t) => ((0, jsx_runtime_1.jsxs)("div", { className: "admin-task-item", children: [(0, jsx_runtime_1.jsxs)("div", { className: "admin-task-title", children: [(0, jsx_runtime_1.jsx)("b", { children: t.title }), " ", (0, jsx_runtime_1.jsxs)("span", { className: "admin-task-reward", children: ["(", t.reward, " USDT)"] })] }), (0, jsx_runtime_1.jsx)("div", { className: "admin-task-desc", children: t.description }), t.link && (0, jsx_runtime_1.jsx)("div", { className: "admin-task-link", children: (0, jsx_runtime_1.jsx)("a", { href: t.link, target: "_blank", rel: "noopener noreferrer", children: "Link" }) }), t.imageUrl && (0, jsx_runtime_1.jsx)("div", { className: "admin-task-img", children: (0, jsx_runtime_1.jsx)("img", { src: t.imageUrl, alt: "task" }) }), t.videoUrl && (0, jsx_runtime_1.jsx)("div", { className: "admin-task-video", children: (0, jsx_runtime_1.jsx)("a", { href: t.videoUrl, target: "_blank", rel: "noopener noreferrer", children: "Video" }) }), t.extraText && (0, jsx_runtime_1.jsx)("div", { className: "admin-task-extra", children: t.extraText }), (0, jsx_runtime_1.jsx)("button", { className: "btn-danger", style: { fontSize: 12, marginTop: 4 }, onClick: () => handleDeleteTask(t._id), children: "O\u2018chirish" })] }, t._id))) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "admin-card", children: [(0, jsx_runtime_1.jsx)("h2", { children: "\uD83D\uDC64 Foydalanuvchilar" }), users.length === 0 ? ((0, jsx_runtime_1.jsx)("p", { className: "admin-muted", children: "Foydalanuvchilar topilmadi" })) : ((0, jsx_runtime_1.jsxs)("table", { className: "admin-table", children: [(0, jsx_runtime_1.jsx)("thead", { children: (0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("th", { children: "Username" }), (0, jsx_runtime_1.jsx)("th", { children: "Email" }), (0, jsx_runtime_1.jsx)("th", { children: "Balance" }), (0, jsx_runtime_1.jsx)("th", { children: "Level" }), (0, jsx_runtime_1.jsx)("th", { children: "Spent" }), (0, jsx_runtime_1.jsx)("th", { children: "Referral Earnings" })] }) }), (0, jsx_runtime_1.jsx)("tbody", { children: users.map((u) => ((0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("td", { children: u.username }), (0, jsx_runtime_1.jsx)("td", { children: u.email }), (0, jsx_runtime_1.jsx)("td", { children: u.balance }), (0, jsx_runtime_1.jsx)("td", { children: u.level }), (0, jsx_runtime_1.jsx)("td", { children: u.totalSpent }), (0, jsx_runtime_1.jsx)("td", { children: u.referralEarnings })] }, u._id))) })] }))] }), cryptoRates && cryptoRates.length > 0 && ((0, jsx_runtime_1.jsxs)("div", { className: "admin-card", children: [(0, jsx_runtime_1.jsx)("h2", { children: "\uD83D\uDCC8 Crypto kurslari" }), (0, jsx_runtime_1.jsx)("ul", { className: "admin-crypto-list", children: cryptoRates.map((r, i) => ((0, jsx_runtime_1.jsxs)("li", { children: [r.symbol, ": ", r.price] }, i))) })] }))] }) }));
                (0, jsx_runtime_1.jsx)("input", { type: "checkbox", checked: noticePinned, onChange: e => setNoticePinned(e.target.checked) });
                {
                    ' ';
                }
                Muhim;
                e;
                'lon (pinned);
            };
        }
        finally {
        }
    });
};
label >
    (0, jsx_runtime_1.jsx)("button", { className: "btn-primary", onClick: handleCreateNotice, children: "E'lonni yuborish" });
{
    noticeStatus && (0, jsx_runtime_1.jsx)("div", { style: { marginTop: 8, fontSize: 13 }, children: noticeStatus });
}
(0, jsx_runtime_1.jsx)("div", { style: { marginTop: 15 }, children: notices.map(n => ((0, jsx_runtime_1.jsxs)("div", { style: { padding: '8px 0', borderBottom: '1px solid #eee' }, children: [(0, jsx_runtime_1.jsx)("div", { children: n.message }), (0, jsx_runtime_1.jsxs)("div", { style: { fontSize: 11, color: '#777' }, children: [(n.createdBy || 'Admin'), ' ', "\u2022", ' ', n.createdAt
                        ? new Date(n.createdAt).toLocaleString('uz-UZ')
                        : ''] }), n._id && ((0, jsx_runtime_1.jsx)("button", { style: { fontSize: 11, marginTop: 4 }, onClick: () => handleDeleteNotice(n._id), children: "O'chirish" }))] }, n._id || n.message + String(n.createdAt)))) });
section >
    (0, jsx_runtime_1.jsxs)("section", { style: { marginTop: 30 }, children: [(0, jsx_runtime_1.jsx)("h2", { children: "\uD83D\uDCB8 Withdraw so'rovlari (local demo)" }), withdraws.length === 0 ? ((0, jsx_runtime_1.jsx)("p", { style: { color: '#888' }, children: "Hozircha withdraw so'rovlari yo'q" })) : ((0, jsx_runtime_1.jsxs)("table", { children: [(0, jsx_runtime_1.jsx)("thead", { children: (0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("th", { children: "Foydalanuvchi" }), (0, jsx_runtime_1.jsx)("th", { children: "Summasi" }), (0, jsx_runtime_1.jsx)("th", { children: "Hamyon" }), (0, jsx_runtime_1.jsx)("th", { children: "Sana" })] }) }), (0, jsx_runtime_1.jsx)("tbody", { children: withdraws.map((w, i) => ((0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("td", { children: w.username }), (0, jsx_runtime_1.jsxs)("td", { children: ["$", w.amount] }), (0, jsx_runtime_1.jsx)("td", { children: w.wallet }), (0, jsx_runtime_1.jsx)("td", { children: new Date(w.createdAt).toLocaleString('uz-UZ') })] }, i))) })] }))] });
{
    cryptoRates && cryptoRates.length > 0 && ((0, jsx_runtime_1.jsxs)("section", { style: { marginTop: 30 }, children: [(0, jsx_runtime_1.jsx)("h2", { children: "\uD83D\uDCC8 Crypto kurslari" }), (0, jsx_runtime_1.jsx)("ul", { children: cryptoRates.map((r, i) => ((0, jsx_runtime_1.jsxs)("li", { children: [r.symbol, ": ", r.price] }, i))) })] }));
}
div >
;
;
;
exports.default = AdminPanel;
