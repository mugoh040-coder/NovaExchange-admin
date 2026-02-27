"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const Header_1 = __importDefault(require("../components/Header"));
const CryptoRates_1 = __importDefault(require("../components/CryptoRates"));
const react_router_dom_1 = require("react-router-dom");
const IndexPage = () => {
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(Header_1.default, {}), (0, jsx_runtime_1.jsx)("h1", { children: "Welcome to the Crypto Referral Platform" }), (0, jsx_runtime_1.jsx)("p", { children: "Join us and start earning rewards through our referral program!" }), (0, jsx_runtime_1.jsx)(CryptoRates_1.default, {}), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h2", { children: "Available Packages" }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Link, { to: "/packages", children: "View Packages" })] }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h2", { children: "Your Tasks" }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Link, { to: "/tasks", children: "View Tasks" })] }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h2", { children: "Admin Panel" }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Link, { to: "/admin", children: "Go to Admin Panel" })] })] }));
};
exports.default = IndexPage;
