import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.route.js';
import userRoutes from './routes/user.route.js';
import propertyRoutes from './routes/property.route.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());



app.use('/api/auth', authRoutes);
app.listen(PORT, () => {
    console.log(` Server đang chạy tại http://localhost:${PORT}`);
});
app.use('/api/users', userRoutes);

app.use('/api/properties', propertyRoutes);

