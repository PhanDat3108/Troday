import jwt from 'jsonwebtoken';


const JWT_SECRET = process.env.JWT_SECRET || 'motel_dev_secret_key_123';

export interface JwtPayload {
    id: string;
    email: string;
    role: 'Admin' | 'Landlord' | 'Tenant';
}

/**
 * [3] Hàm cấp Token (Dùng lúc Đăng nhập thành công)
 * @param payload - Dữ liệu của User (id, email, role)
 * @returns Một chuỗi Token dài ngoằng (Tờ giấy thông hành)
 */
export const generateToken = (payload: JwtPayload): string => {

    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: '7d',
    });
};

/**
 * [4] Hàm kiểm tra Token (Dùng làm bảo vệ ở cổng các API)
 * @param token - Chuỗi Token mà người dùng gửi lên
 * @returns Dữ liệu Payload (nếu thẻ thật) HOẶC null (nếu thẻ giả/hết hạn)
 */
export const verifyToken = (token: string): JwtPayload | null => {
    try {

        const decoded = jwt.verify(token, JWT_SECRET);


        return decoded as JwtPayload;
    } catch (error) {

        return null;
    }
};