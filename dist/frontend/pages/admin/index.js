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
const AdminPanel_1 = __importDefault(require("../../components/AdminPanel"));
const crypto_service_1 = require("../../services/crypto.service");
const AdminPage = () => {
    const [cryptoRates, setCryptoRates] = (0, react_1.useState)([]);
    (0, react_1.useEffect)(() => {
        const getCryptoRates = () => __awaiter(void 0, void 0, void 0, function* () {
            const rates = yield (0, crypto_service_1.fetchCryptoRates)();
            setCryptoRates(rates);
        });
        getCryptoRates();
    }, []);
    return ((0, jsx_runtime_1.jsx)("div", { className: "admin-page", children: (0, jsx_runtime_1.jsxs)("div", { className: "admin-shell", children: [(0, jsx_runtime_1.jsxs)("header", { className: "admin-header", children: [(0, jsx_runtime_1.jsxs)("div", { className: "admin-title-block", children: [(0, jsx_runtime_1.jsx)("div", { className: "admin-logo-mark", children: "NX" }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h1", { children: "NovaExchange Admin" }), (0, jsx_runtime_1.jsx)("p", { className: "admin-subtitle", children: "Paketlar, e'lonlar va withdraw so'rovlarini boshqarish paneli." })] })] }), (0, jsx_runtime_1.jsx)("div", { className: "admin-meta", children: (0, jsx_runtime_1.jsx)("span", { className: "admin-badge", children: "Real-time crypto kurslari" }) })] }), (0, jsx_runtime_1.jsx)("main", { className: "admin-main", children: (0, jsx_runtime_1.jsx)(AdminPanel_1.default, { cryptoRates: cryptoRates }) })] }) }));
};
exports.default = AdminPage;
