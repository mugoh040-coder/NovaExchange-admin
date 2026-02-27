import { Request, Response } from 'express';
import Notice from '../models/notice.model';

class NoticeController {
    async getAll(req: Request, res: Response) {
        try {
            const notices = await Notice.find().sort({ pinned: -1, createdAt: -1 });
            res.json(notices);
        } catch (error: any) {
            res.status(500).json({ message: error.message });
        }
    }

    async create(req: Request, res: Response) {
        try {
            const { message, createdBy, pinned } = req.body;
            const notice = new Notice({ message, createdBy, pinned });
            await notice.save();
            res.status(201).json(notice);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await Notice.findByIdAndDelete(id);
            res.json({ message: 'Deleted' });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    }
}

export default new NoticeController();
