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
import TaskCard from '../components/TaskCard';
import { fetchTasks } from '../services/taskService'; // Assuming you have a service to fetch tasks
const TasksPage = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const loadTasks = () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const fetchedTasks = yield fetchTasks();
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
        return _jsx("div", { children: "Loading tasks..." });
    }
    if (error) {
        return _jsxs("div", { children: ["Error loading tasks: ", error] });
    }
    return (_jsxs("div", { children: [_jsx("h1", { children: "User Tasks" }), _jsx("div", { children: tasks.map(task => (_jsx(TaskCard, { task: task }, task.id))) })] }));
};
export default TasksPage;
