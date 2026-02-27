import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';

const authService = new AuthService();

class AuthController {
    public async register(req: Request, res: Response): Promise<void> {
        try {
            const { email, password, username, referralCode } = req.body;
            const user = await authService.register(email, password, username, referralCode);
            res.status(201).json({ user, message: 'User registered successfully' });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    }

    public async login(req: Request, res: Response): Promise<void> {
        try {
            const { email, password } = req.body;
            const result = await authService.login(email, password);
            res.status(200).json(result);
        } catch (error: any) {
            res.status(401).json({ message: error.message });
        }
    }

    public async logout(req: Request, res: Response): Promise<void> {
        try {
            await authService.logout(req.body.userId);
            res.status(200).json({ message: 'Logged out successfully' });
        } catch (error: any) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default new AuthController();