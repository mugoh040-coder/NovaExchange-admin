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
const task_model_1 = __importDefault(require("../models/task.model"));
class TasksController {
    getTasks(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const tasks = yield task_model_1.default.find();
                res.status(200).json(tasks);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving tasks', error: error.message });
            }
        });
    }
    createTask(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { title, description, userId, reward } = req.body;
                const newTask = new task_model_1.default({ title, description, userId, reward });
                yield newTask.save();
                res.status(201).json(newTask);
            }
            catch (error) {
                res.status(500).json({ message: 'Error creating task', error: error.message });
            }
        });
    }
    getUserTasks(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { userId } = req.params;
                const tasks = yield task_model_1.default.find({ userId });
                res.status(200).json(tasks);
            }
            catch (error) {
                res.status(500).json({ message: 'Error retrieving tasks', error: error.message });
            }
        });
    }
    updateTask(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id } = req.params;
                const updatedTask = yield task_model_1.default.findByIdAndUpdate(id, req.body, { new: true });
                if (!updatedTask) {
                    res.status(404).json({ message: 'Task not found' });
                    return;
                }
                res.status(200).json(updatedTask);
            }
            catch (error) {
                res.status(500).json({ message: 'Error updating task', error: error.message });
            }
        });
    }
    deleteTask(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { id } = req.params;
                const deletedTask = yield task_model_1.default.findByIdAndDelete(id);
                if (!deletedTask) {
                    res.status(404).json({ message: 'Task not found' });
                    return;
                }
                res.status(200).json({ message: 'Task deleted successfully' });
            }
            catch (error) {
                res.status(500).json({ message: 'Error deleting task', error: error.message });
            }
        });
    }
}
exports.default = new TasksController();
