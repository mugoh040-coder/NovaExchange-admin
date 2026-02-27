"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const TaskCard = ({ title, description, imageUrl, videoUrl, reward, level }) => {
    return ((0, jsx_runtime_1.jsxs)("div", { className: "task-card", children: [(0, jsx_runtime_1.jsx)("h3", { children: title }), (0, jsx_runtime_1.jsx)("p", { children: description }), imageUrl && (0, jsx_runtime_1.jsx)("img", { src: imageUrl, alt: title }), videoUrl && ((0, jsx_runtime_1.jsx)("div", { className: "video-container", children: (0, jsx_runtime_1.jsxs)("video", { controls: true, children: [(0, jsx_runtime_1.jsx)("source", { src: videoUrl, type: "video/mp4" }), "Your browser does not support the video tag."] }) })), (0, jsx_runtime_1.jsxs)("div", { className: "task-reward", children: [(0, jsx_runtime_1.jsxs)("span", { children: ["Reward: ", reward, " USDT"] }), (0, jsx_runtime_1.jsxs)("span", { children: ["Level: ", level] })] })] }));
};
exports.default = TaskCard;
