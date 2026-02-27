import { Request, Response } from 'express';
import Task from '../models/task.model';

class TasksController {
    public async getTasks(req: Request, res: Response): Promise<void> {
        try {
            const tasks = await Task.find();
            res.status(200).json(tasks);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving tasks', error: error.message });
        }
    }

    public async createTask(req: Request, res: Response): Promise<void> {
        try {
            const { title, description, userId, reward } = req.body;
            const newTask = new Task({ title, description, userId, reward });
            await newTask.save();
            res.status(201).json(newTask);
        } catch (error: any) {
            res.status(500).json({ message: 'Error creating task', error: error.message });
        }
    }

    public async getUserTasks(req: Request, res: Response): Promise<void> {
        try {
            const { userId } = req.params;
            const tasks = await Task.find({ userId });
            res.status(200).json(tasks);
        } catch (error: any) {
            res.status(500).json({ message: 'Error retrieving tasks', error: error.message });
        }
    }

    public async updateTask(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const updatedTask = await Task.findByIdAndUpdate(id, req.body, { new: true });
            if (!updatedTask) {
                res.status(404).json({ message: 'Task not found' });
                return;
            }
            res.status(200).json(updatedTask);
        } catch (error: any) {
            res.status(500).json({ message: 'Error updating task', error: error.message });
        }
    }

    public async deleteTask(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const deletedTask = await Task.findByIdAndDelete(id);
            if (!deletedTask) {
                res.status(404).json({ message: 'Task not found' });
                return;
            }
            res.status(200).json({ message: 'Task deleted successfully' });
        } catch (error: any) {
            res.status(500).json({ message: 'Error deleting task', error: error.message });
        }
    }
}

export default new TasksController();