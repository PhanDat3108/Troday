import express from 'express';
import { getProfile } from '../controllers/user.controller.js';
import { verifyUser } from '../middlewares/auth.middleware.js';
import { register, login, forgotPassword, verifyOtp, resetPassword } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/register', register);

router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOtp);
router.post('/reset-password', resetPassword);
router.get('/me', verifyUser, getProfile);


export default router;