"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const AdminPanel_1 = __importDefault(require("./AdminPanel"));
require("./App.css");
function App() {
    return (0, jsx_runtime_1.jsx)(AdminPanel_1.default, {});
}
exports.default = App;
