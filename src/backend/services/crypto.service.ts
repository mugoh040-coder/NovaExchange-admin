import axios from 'axios';

const CRYPTO_API_URL = 'https://api.coingecko.com/api/v3/simple/price';

export const fetchCryptoRates = async (ids: string[], vsCurrency: string) => {
    try {
        const response = await axios.get(CRYPTO_API_URL, {
            params: {
                ids: ids.join(','),
                vs_currencies: vsCurrency,
            },
        });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching cryptocurrency rates: ' + error.message);
    }
};

export const getSupportedCryptos = () => {
    return ['bitcoin', 'ethereum', 'litecoin', 'ripple', 'dogecoin'];
};