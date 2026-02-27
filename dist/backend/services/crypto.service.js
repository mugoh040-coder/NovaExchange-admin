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
exports.getSupportedCryptos = exports.fetchCryptoRates = void 0;
const axios_1 = __importDefault(require("axios"));
const CRYPTO_API_URL = 'https://api.coingecko.com/api/v3/simple/price';
const fetchCryptoRates = (ids, vsCurrency) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const response = yield axios_1.default.get(CRYPTO_API_URL, {
            params: {
                ids: ids.join(','),
                vs_currencies: vsCurrency,
            },
        });
        return response.data;
    }
    catch (error) {
        throw new Error('Error fetching cryptocurrency rates: ' + error.message);
    }
});
exports.fetchCryptoRates = fetchCryptoRates;
const getSupportedCryptos = () => {
    return ['bitcoin', 'ethereum', 'litecoin', 'ripple', 'dogecoin'];
};
exports.getSupportedCryptos = getSupportedCryptos;
