import pool from '../config/db.js';
import { hashPassword, comparePassword } from '../utils/password.util.js';
import { generateToken } from '../utils/jwt.util.js';
import { RegisterReqBody, LoginReqBody, AuthResponse, ResetPasswordReqBody } from '../types/auth.type.js';
import crypto from 'crypto';
import { sendOtpEmail } from './email.service.js';

// xử lý query đăng ký
const registerService = async (data: RegisterReqBody): Promise<AuthResponse> => {
    const [existingUsers]: any = await pool.query(
        `SELECT * FROM Users WHERE email=?`, [data.email]
    );
    if (existingUsers.length > 0) {
        throw new Error("Email đã có người dùng");
    }

    const hashedPass = await hashPassword(data.password);
    const userId = crypto.randomUUID();
    const role = data.role || 'Tenant';

    await pool.query(
        `INSERT INTO Users (id, email, passwordHash, fullname, phone, role) VALUES (?, ?, ?, ?, ?, ?)`,
        [userId, data.email, hashedPass, data.fullName, data.phone || null, role]
    );

    const token = generateToken({ id: userId, email: data.email, role });
    return {
        user: {
            id: userId,
            email: data.email,
            fullName: data.fullName,
            role,
        },
        token,
    };


}
// xử lý đăng nhập
const loginService = async (data: LoginReqBody): Promise<AuthResponse> => {
    const [users]: any = await pool.query(`SELECT * FROM Users WHERE email=?`, [data.email]);
    if (users.length === 0) {
        throw new Error("Tài khoản không tồn tại");
    }

    const user = users[0];
    const isMatch = await comparePassword(data.password, user.passwordHash);
    if (!isMatch) {
        throw new Error("Sai mật khẩu");
    }

    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    return {
        user: {
            id: user.id,
            email: user.email,
            fullName: user.fullname,
            role: user.role,
        },
        token,
    };

}
//tạo và lưu otp vào db
const createOtp = async (email: string) => {
    const [existingUsers]: any = await pool.query(`SELECT * FROM Users WHERE email=?`, [email]);
    if (existingUsers.length < 1) {
        throw new Error("Không tồn tại email");

    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 5 * 60 * 1000);

    await pool.query("UPDATE Users SET resetOtp = ?, resetOtpExpires = ? WHERE email = ?", [otp, expires, email])
    await sendOtpEmail(email, otp);
    return { success: true }
}
// kiểm tra otp 
const checkOtp = async (email: string, otp: string) => {
    const [rows]: any = await pool.query(`SELECT resetOtp, resetOtpExpires FROM Users WHERE email = ?`, [email])
    if (!rows[0] || !rows[0].resetOtp) {
        throw new Error("Mã xác nhận không tồn tại")
    }
    if (rows[0].resetOtp != otp) {
        throw new Error("Mã xác nhận sai")
    }
    const currentTime = new Date()
    const expiresTime = new Date(rows[0].resetOtpExpires)
    if (currentTime > expiresTime) {
        throw new Error("Mã xác nhận đã hết hạn")
    }
    return { success: true, message: "Mã hợp lệ!" };
}
//cập nhật mk mới vào otp
const resetPasswordService = async (data: ResetPasswordReqBody) => {
    await checkOtp(data.email, data.otp);
    const hashedPass = await hashPassword(data.newpassword);
    await pool.query(`UPDATE  Users SET passwordHash=? ,resetOtp=NULL, resetOtpExpires = NULL WHERE email=?`, [hashedPass, data.email])

    return { success: true, message: "Đổi mật khẩu thành công!" };
}
export { loginService, registerService, checkOtp, createOtp, resetPasswordService };