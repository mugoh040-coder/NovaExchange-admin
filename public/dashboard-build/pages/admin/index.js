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
import AdminPanel from '../../components/AdminPanel';
import { fetchCryptoRates } from '../../services/crypto.service';
const AdminPage = () => {
    const [cryptoRates, setCryptoRates] = useState([]);
    useEffect(() => {
        const getCryptoRates = () => __awaiter(void 0, void 0, void 0, function* () {
            const rates = yield fetchCryptoRates();
            setCryptoRates(rates);
        });
        getCryptoRates();
    }, []);
    return (_jsx("div", { className: "admin-page", children: _jsxs("div", { className: "admin-shell", children: [_jsxs("header", { className: "admin-header", children: [_jsxs("div", { className: "admin-title-block", children: [_jsx("div", { className: "admin-logo-mark", children: "NX" }), _jsxs("div", { children: [_jsx("h1", { children: "NovaExchange Admin" }), _jsx("p", { className: "admin-subtitle", children: "Paketlar, e'lonlar va withdraw so'rovlarini boshqarish paneli." })] })] }), _jsx("div", { className: "admin-meta", children: _jsx("span", { className: "admin-badge", children: "Real-time crypto kurslari" }) })] }), _jsx("main", { className: "admin-main", children: _jsx(AdminPanel, { cryptoRates: cryptoRates }) })] }) }));
};
export default AdminPage;
