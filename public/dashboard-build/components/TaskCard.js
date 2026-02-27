import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const TaskCard = ({ title, description, imageUrl, videoUrl, reward, level }) => {
    return (_jsxs("div", { className: "task-card", children: [_jsx("h3", { children: title }), _jsx("p", { children: description }), imageUrl && _jsx("img", { src: imageUrl, alt: title }), videoUrl && (_jsx("div", { className: "video-container", children: _jsxs("video", { controls: true, children: [_jsx("source", { src: videoUrl, type: "video/mp4" }), "Your browser does not support the video tag."] }) })), _jsxs("div", { className: "task-reward", children: [_jsxs("span", { children: ["Reward: ", reward, " USDT"] }), _jsxs("span", { children: ["Level: ", level] })] })] }));
};
export default TaskCard;
