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
import PackageCard from '../components/PackageCard';
import { fetchPackages } from '../services/packageService';
const PackagesPage = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const loadPackages = () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const data = yield fetchPackages();
                setPackages(data);
            }
            catch (err) {
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        });
        loadPackages();
    }, []);
    if (loading) {
        return _jsx("div", { children: "Loading packages..." });
    }
    if (error) {
        return _jsxs("div", { children: ["Error loading packages: ", error] });
    }
    return (_jsxs("div", { children: [_jsx("h1", { children: "GACHA Packages" }), _jsx("div", { className: "packages-grid", children: packages.map((pkg) => (_jsx(PackageCard, { package: pkg }, pkg.id))) })] }));
};
export default PackagesPage;
