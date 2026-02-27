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
    const [packages, setPackages] = useState([]);
    const [notices, setNotices] = useState([]);
    const [noticeMessage, setNoticeMessage] = useState('');
    const [noticePinned, setNoticePinned] = useState(false);
    const [noticeStatus, setNoticeStatus] = useState('');
    const [withdraws, setWithdraws] = useState([]);
    // Load initial data
    useEffect(() => {
        loadPackages();
        loadNotices();
        loadWithdrawsLocal();
    }, []);
    const loadPackages = () => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_URL}/packages`);
            const AdminPanel = ({ cryptoRates }) => {
                // ...existing code...
                const [tasks, setTasks] = useState([]);
                const [taskForm, setTaskForm] = useState({ title: '', description: '', reward: '', link: '', imageUrl: '', videoUrl: '', extraText: '' });
                const [taskStatus, setTaskStatus] = useState('');
                const [users, setUsers] = useState([]);
                const [userStatus, setUserStatus] = useState('');
                useEffect(() => {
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
                return (_jsx("div", { className: "admin-panel nova-admin-bg", children: _jsxs("div", { className: "admin-panel-shell", children: [_jsxs("div", { className: "admin-card", children: [_jsx("h2", { children: "\uD83D\uDCB8 Withdraw so'rovlari" }), withdraws.length === 0 ? (_jsx("p", { className: "admin-muted", children: "Hozircha withdraw so'rovlari yo'q" })) : (_jsxs("table", { className: "admin-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Foydalanuvchi" }), _jsx("th", { children: "Summasi" }), _jsx("th", { children: "Hamyon" }), _jsx("th", { children: "Sana" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "Amal" })] }) }), _jsx("tbody", { children: withdraws.map((w, i) => (_jsxs("tr", { children: [_jsx("td", { children: w.username }), _jsxs("td", { children: ["$", w.amount] }), _jsx("td", { children: w.wallet }), _jsx("td", { children: new Date(w.createdAt).toLocaleString('uz-UZ') }), _jsx("td", { children: _jsx("span", { className: `admin-status admin-status-${w.status}`, children: w.status }) }), _jsxs("td", { children: [_jsx("button", { className: "btn-primary", style: { fontSize: 12, marginRight: 4 }, onClick: () => updateWithdrawStatus(i, 'approved'), children: "Tasdiqlash" }), _jsx("button", { className: "btn-danger", style: { fontSize: 12 }, onClick: () => updateWithdrawStatus(i, 'rejected'), children: "Rad etish" })] })] }, i))) })] }))] }), _jsxs("div", { className: "admin-card", children: [_jsx("h2", { children: "\uD83D\uDCDD Vazifalar (tasks)" }), _jsxs("div", { className: "admin-task-form", children: [_jsx("input", { className: "input-field", name: "title", placeholder: "Sarlavha", value: taskForm.title, onChange: handleTaskFormChange }), _jsx("textarea", { className: "input-field", name: "description", placeholder: "Tavsif", value: taskForm.description, onChange: handleTaskFormChange, rows: 2 }), _jsx("input", { className: "input-field", name: "reward", placeholder: "Mukofot (USDT)", value: taskForm.reward, onChange: handleTaskFormChange }), _jsx("input", { className: "input-field", name: "link", placeholder: "Link (ixtiyoriy)", value: taskForm.link, onChange: handleTaskFormChange }), _jsx("input", { className: "input-field", name: "imageUrl", placeholder: "Rasm URL (ixtiyoriy)", value: taskForm.imageUrl, onChange: handleTaskFormChange }), _jsx("input", { className: "input-field", name: "videoUrl", placeholder: "Video URL (ixtiyoriy)", value: taskForm.videoUrl, onChange: handleTaskFormChange }), _jsx("textarea", { className: "input-field", name: "extraText", placeholder: "Qo\u2018shimcha matn (ixtiyoriy)", value: taskForm.extraText, onChange: handleTaskFormChange, rows: 2 }), _jsx("button", { className: "btn-primary", onClick: handleCreateTask, children: "Vazifa yaratish" }), taskStatus && _jsx("div", { className: "admin-muted", style: { marginTop: 8 }, children: taskStatus })] }), _jsx("div", { className: "admin-task-list", children: tasks.map((t) => (_jsxs("div", { className: "admin-task-item", children: [_jsxs("div", { className: "admin-task-title", children: [_jsx("b", { children: t.title }), " ", _jsxs("span", { className: "admin-task-reward", children: ["(", t.reward, " USDT)"] })] }), _jsx("div", { className: "admin-task-desc", children: t.description }), t.link && _jsx("div", { className: "admin-task-link", children: _jsx("a", { href: t.link, target: "_blank", rel: "noopener noreferrer", children: "Link" }) }), t.imageUrl && _jsx("div", { className: "admin-task-img", children: _jsx("img", { src: t.imageUrl, alt: "task" }) }), t.videoUrl && _jsx("div", { className: "admin-task-video", children: _jsx("a", { href: t.videoUrl, target: "_blank", rel: "noopener noreferrer", children: "Video" }) }), t.extraText && _jsx("div", { className: "admin-task-extra", children: t.extraText }), _jsx("button", { className: "btn-danger", style: { fontSize: 12, marginTop: 4 }, onClick: () => handleDeleteTask(t._id), children: "O\u2018chirish" })] }, t._id))) })] }), _jsxs("div", { className: "admin-card", children: [_jsx("h2", { children: "\uD83D\uDC64 Foydalanuvchilar" }), users.length === 0 ? (_jsx("p", { className: "admin-muted", children: "Foydalanuvchilar topilmadi" })) : (_jsxs("table", { className: "admin-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Username" }), _jsx("th", { children: "Email" }), _jsx("th", { children: "Balance" }), _jsx("th", { children: "Level" }), _jsx("th", { children: "Spent" }), _jsx("th", { children: "Referral Earnings" })] }) }), _jsx("tbody", { children: users.map((u) => (_jsxs("tr", { children: [_jsx("td", { children: u.username }), _jsx("td", { children: u.email }), _jsx("td", { children: u.balance }), _jsx("td", { children: u.level }), _jsx("td", { children: u.totalSpent }), _jsx("td", { children: u.referralEarnings })] }, u._id))) })] }))] }), cryptoRates && cryptoRates.length > 0 && (_jsxs("div", { className: "admin-card", children: [_jsx("h2", { children: "\uD83D\uDCC8 Crypto kurslari" }), _jsx("ul", { className: "admin-crypto-list", children: cryptoRates.map((r, i) => (_jsxs("li", { children: [r.symbol, ": ", r.price] }, i))) })] }))] }) }));
                _jsx("input", { type: "checkbox", checked: noticePinned, onChange: e => setNoticePinned(e.target.checked) });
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
    _jsx("button", { className: "btn-primary", onClick: handleCreateNotice, children: "E'lonni yuborish" });
{
    noticeStatus && _jsx("div", { style: { marginTop: 8, fontSize: 13 }, children: noticeStatus });
}
_jsx("div", { style: { marginTop: 15 }, children: notices.map(n => (_jsxs("div", { style: { padding: '8px 0', borderBottom: '1px solid #eee' }, children: [_jsx("div", { children: n.message }), _jsxs("div", { style: { fontSize: 11, color: '#777' }, children: [(n.createdBy || 'Admin'), ' ', "\u2022", ' ', n.createdAt
                        ? new Date(n.createdAt).toLocaleString('uz-UZ')
                        : ''] }), n._id && (_jsx("button", { style: { fontSize: 11, marginTop: 4 }, onClick: () => handleDeleteNotice(n._id), children: "O'chirish" }))] }, n._id || n.message + String(n.createdAt)))) });
section >
    _jsxs("section", { style: { marginTop: 30 }, children: [_jsx("h2", { children: "\uD83D\uDCB8 Withdraw so'rovlari (local demo)" }), withdraws.length === 0 ? (_jsx("p", { style: { color: '#888' }, children: "Hozircha withdraw so'rovlari yo'q" })) : (_jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Foydalanuvchi" }), _jsx("th", { children: "Summasi" }), _jsx("th", { children: "Hamyon" }), _jsx("th", { children: "Sana" })] }) }), _jsx("tbody", { children: withdraws.map((w, i) => (_jsxs("tr", { children: [_jsx("td", { children: w.username }), _jsxs("td", { children: ["$", w.amount] }), _jsx("td", { children: w.wallet }), _jsx("td", { children: new Date(w.createdAt).toLocaleString('uz-UZ') })] }, i))) })] }))] });
{
    cryptoRates && cryptoRates.length > 0 && (_jsxs("section", { style: { marginTop: 30 }, children: [_jsx("h2", { children: "\uD83D\uDCC8 Crypto kurslari" }), _jsx("ul", { children: cryptoRates.map((r, i) => (_jsxs("li", { children: [r.symbol, ": ", r.price] }, i))) })] }));
}
div >
;
;
;
export default AdminPanel;
