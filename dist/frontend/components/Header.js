"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const Header = () => {
    const [isLoggedIn, setIsLoggedIn] = (0, react_1.useState)(!!localStorage.getItem('token'));
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        setIsLoggedIn(false);
        window.location.href = '/';
    };
    return ((0, jsx_runtime_1.jsx)("header", { className: "header", children: (0, jsx_runtime_1.jsxs)("div", { className: "header-container", children: [(0, jsx_runtime_1.jsx)("h1", { children: "\uD83D\uDCB0 Crypto Referral Platform" }), (0, jsx_runtime_1.jsx)("nav", { className: "navbar", children: (0, jsx_runtime_1.jsxs)("ul", { children: [(0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { href: "/", children: "\uD83C\uDFE0 Bosh Sahifa" }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { href: "/about", children: "\u2139\uFE0F Haqida" }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { href: "/tasks", children: "\uD83D\uDCCB Vazifalar" }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { href: "/packages", children: "\uD83D\uDCE6 Paketlar" }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { href: "/wallet", children: "\uD83D\uDCBC Hisob" }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { href: "/users", children: "\uD83D\uDC65 Foydalanuvchilar" }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { href: "/referral", children: "\uD83E\uDD1D Referral" }) }), isLoggedIn && (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { href: "/admin", children: "\u2699\uFE0F Admin" }) }), isLoggedIn && ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("button", { onClick: handleLogout, className: "logout-btn", children: "\uD83D\uDEAA Chiqish" }) }))] }) })] }) }));
};
exports.default = Header;
