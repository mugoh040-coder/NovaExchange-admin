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
const CryptoRates = () => {
    const [cryptoRates, setCryptoRates] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchCryptoRates = () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const response = yield fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,litecoin&vs_currencies=usd');
                const data = yield response.json();
                setCryptoRates(data);
            }
            catch (error) {
                console.error('Error fetching crypto rates:', error);
            }
            finally {
                setLoading(false);
            }
        });
        fetchCryptoRates();
    }, []);
    if (loading) {
        return _jsx("div", { children: "Loading..." });
    }
    return (_jsxs("div", { children: [_jsx("h2", { children: "Current Cryptocurrency Rates" }), _jsx("ul", { children: Object.entries(cryptoRates).map(([key, value]) => (_jsxs("li", { children: [key.charAt(0).toUpperCase() + key.slice(1), ": $", value.usd] }, key))) })] }));
};
export default CryptoRates;
