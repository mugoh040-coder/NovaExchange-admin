import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
const Header = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        setIsLoggedIn(false);
        window.location.href = '/';
    };
    return (_jsx("header", { className: "header", children: _jsxs("div", { className: "header-container", children: [_jsx("h1", { children: "\uD83D\uDCB0 Crypto Referral Platform" }), _jsx("nav", { className: "navbar", children: _jsxs("ul", { children: [_jsx("li", { children: _jsx("a", { href: "/", children: "\uD83C\uDFE0 Bosh Sahifa" }) }), _jsx("li", { children: _jsx("a", { href: "/about", children: "\u2139\uFE0F Haqida" }) }), _jsx("li", { children: _jsx("a", { href: "/tasks", children: "\uD83D\uDCCB Vazifalar" }) }), _jsx("li", { children: _jsx("a", { href: "/packages", children: "\uD83D\uDCE6 Paketlar" }) }), _jsx("li", { children: _jsx("a", { href: "/wallet", children: "\uD83D\uDCBC Hisob" }) }), _jsx("li", { children: _jsx("a", { href: "/users", children: "\uD83D\uDC65 Foydalanuvchilar" }) }), _jsx("li", { children: _jsx("a", { href: "/referral", children: "\uD83E\uDD1D Referral" }) }), isLoggedIn && _jsx("li", { children: _jsx("a", { href: "/admin", children: "\u2699\uFE0F Admin" }) }), isLoggedIn && (_jsx("li", { children: _jsx("button", { onClick: handleLogout, className: "logout-btn", children: "\uD83D\uDEAA Chiqish" }) }))] }) })] }) }));
};
export default Header;
