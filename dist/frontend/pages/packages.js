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
const PackageCard_1 = __importDefault(require("../components/PackageCard"));
const packageService_1 = require("../services/packageService");
const PackagesPage = () => {
    const [packages, setPackages] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)(null);
    (0, react_1.useEffect)(() => {
        const loadPackages = () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const data = yield (0, packageService_1.fetchPackages)();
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
        return (0, jsx_runtime_1.jsx)("div", { children: "Loading packages..." });
    }
    if (error) {
        return (0, jsx_runtime_1.jsxs)("div", { children: ["Error loading packages: ", error] });
    }
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h1", { children: "GACHA Packages" }), (0, jsx_runtime_1.jsx)("div", { className: "packages-grid", children: packages.map((pkg) => ((0, jsx_runtime_1.jsx)(PackageCard_1.default, { package: pkg }, pkg.id))) })] }));
};
exports.default = PackagesPage;
