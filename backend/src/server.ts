import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/db.js';// Lưu ý: Dùng ES Modules Node.js bắt buộc phải có đuôi .js khi import file local

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
import authRoutes from './routes/auth.route.js';
import userRoutes from './routes/user.route.js';


app.use('/api/auth', authRoutes);
app.listen(PORT, () => {
    console.log(` Server đang chạy tại http://localhost:${PORT}`);
});
app.use('/api/users', userRoutes);