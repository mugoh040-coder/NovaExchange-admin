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
const TaskCard_1 = __importDefault(require("../components/TaskCard"));
const taskService_1 = require("../services/taskService"); // Assuming you have a service to fetch tasks
const TasksPage = () => {
    const [tasks, setTasks] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)(null);
    (0, react_1.useEffect)(() => {
        const loadTasks = () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const fetchedTasks = yield (0, taskService_1.fetchTasks)();
                setTasks(fetchedTasks);
            }
            catch (err) {
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        });
        loadTasks();
    }, []);
    if (loading) {
        return (0, jsx_runtime_1.jsx)("div", { children: "Loading tasks..." });
    }
    if (error) {
        return (0, jsx_runtime_1.jsxs)("div", { children: ["Error loading tasks: ", error] });
    }
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h1", { children: "User Tasks" }), (0, jsx_runtime_1.jsx)("div", { children: tasks.map(task => ((0, jsx_runtime_1.jsx)(TaskCard_1.default, { task: task }, task.id))) })] }));
};
exports.default = TasksPage;
