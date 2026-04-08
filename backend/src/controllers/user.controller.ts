import { Response } from 'express';
import { CustomRequest } from '../middlewares/auth.middleware.js';

export const getProfile = async (req: CustomRequest, res: Response): Promise<void> => {
    try {
        const currentUser = req.user;

        res.status(200).json({
            success: true,
            message: 'Chào mừng bạn đã vào được khu vực VIP!',
            data: currentUser
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Lỗi hệ thống' });
    }
};