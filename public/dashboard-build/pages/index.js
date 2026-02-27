import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Header from '../components/Header';
import CryptoRates from '../components/CryptoRates';
import { Link } from 'react-router-dom';
const IndexPage = () => {
    return (_jsxs("div", { children: [_jsx(Header, {}), _jsx("h1", { children: "Welcome to the Crypto Referral Platform" }), _jsx("p", { children: "Join us and start earning rewards through our referral program!" }), _jsx(CryptoRates, {}), _jsxs("div", { children: [_jsx("h2", { children: "Available Packages" }), _jsx(Link, { to: "/packages", children: "View Packages" })] }), _jsxs("div", { children: [_jsx("h2", { children: "Your Tasks" }), _jsx(Link, { to: "/tasks", children: "View Tasks" })] }), _jsxs("div", { children: [_jsx("h2", { children: "Admin Panel" }), _jsx(Link, { to: "/admin", children: "Go to Admin Panel" })] })] }));
};
export default IndexPage;
