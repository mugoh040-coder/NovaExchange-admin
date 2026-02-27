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
const CryptoRates = () => {
    const [cryptoRates, setCryptoRates] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    (0, react_1.useEffect)(() => {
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
        return (0, jsx_runtime_1.jsx)("div", { children: "Loading..." });
    }
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h2", { children: "Current Cryptocurrency Rates" }), (0, jsx_runtime_1.jsx)("ul", { children: Object.entries(cryptoRates).map(([key, value]) => ((0, jsx_runtime_1.jsxs)("li", { children: [key.charAt(0).toUpperCase() + key.slice(1), ": $", value.usd] }, key))) })] }));
};
exports.default = CryptoRates;
