import { Request, Response, NextFunction } from 'express';
import { verifyToken, JwtPayload } from '../utils/jwt.util.js';
export interface CustomRequest extends Request {
    user?: JwtPayload;
}
const verifyUser = (req: CustomRequest, res: Response, next: NextFunction): void => {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({
            success: false,
            message: 'Từ chối truy cập: Bạn chưa đăng nhập!'
        });
        return;
    }
    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    if (!decoded) {
        res.status(403).json({
            success: false,
            message: 'Từ chối truy cập: Token không hợp lệ hoặc đã hết hạn!'
        });
        return;
    }
    req.user = decoded;
    next();
}
export { verifyUser };