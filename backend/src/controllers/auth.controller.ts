import { registerService, loginService, createOtp, checkOtp, resetPasswordService } from "../services/auth.service.js";
import { Request, Response } from "express";
import { RegisterReqBody, LoginReqBody, ResetPasswordReqBody } from "../types/auth.type.js";
import { sendOtpEmail } from "../services/email.service.js";


// control đăng ký
const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const userdata: RegisterReqBody = req.body;
        const result = await registerService(userdata);
        res.status(201).json({
            success: true,
            message: "Đăng ký thành công",
            data: result,
        });
    }
    catch (err: any) {
        res.status(400).json({
            success: false,
            message: err?.message || "Lỗi chưa xác định khi đăng ký"
        });
    }
}
// control đăng nhập
const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const logindata: LoginReqBody = req.body;
        const result = await loginService(logindata);
        res.status(200).json({
            success: true,
            message: "Đăng nhập thành công",
            data: result,
        });
    }
    catch (err: any) {
        res.status(401).json({
            success: false,
            message: err?.message || "Lỗi chưa xác định khi đăng nhập"
        });
    }
}
//for
const forgotPassword = async (req: Request, res: Response): Promise<void> => {
    try {
        const resetdata: ResetPasswordReqBody = req.body;

        await createOtp(resetdata.email)
        res.status(200).json({
            success: true,
            message: "Vui lòng kiểm tra email",
        })

    }
    catch (err: any) {
        res.status(401).json({
            success: false,
            message: err?.message || "Lỗi chưa xác định"
        });
    }
}
const verifyOtp = async (req: Request, res: Response): Promise<void> => {
    try {
        const resetdata: ResetPasswordReqBody = req.body;
        await checkOtp(resetdata.email, resetdata.otp)
        res.status(200).json({
            success: true,
            message: "OTP chính xác vui lòng nhập mật khẩu mới",
        })
    }
    catch (err: any) {
        res.status(401).json({
            success: false,
            message: err?.message || "Lỗi xác thực otp"
        })
    }
}
const resetPassword = async (req: Request, res: Response): Promise<void> => {
    try {
        const resetdata: ResetPasswordReqBody = req.body;
        await resetPasswordService(resetdata);
        res.status(200).json({
            success: true,
            message: "Mật khẩu mới đã được thiết lập",
        })
    }
    catch (err: any) {
        res.status(401).json({
            success: false,
            message: err?.message || "Lỗi xác thực otp"
        })
    }
}
export { register, login, forgotPassword, verifyOtp, resetPassword };