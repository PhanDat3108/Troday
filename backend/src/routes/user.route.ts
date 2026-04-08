import express from 'express';
import { getProfile } from '../controllers/user.controller.js';
import { verifyUser } from '../middlewares/auth.middleware.js'; // Gọi anh Bảo Vệ ra

const router = express.Router();

// XẾP ĐỘI HÌNH: 
// Khi khách gọi GET /me -> Gặp Anh Bảo Vệ (verifyUser) TRƯỚC -> Qua được mới gặp Lễ tân (getProfile)
router.get('/me', verifyUser, getProfile);

export default router;