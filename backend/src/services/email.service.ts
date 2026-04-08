import nodemailer from 'nodemailer';
import { MailOptions } from '../types/auth.type.js';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: "phandat31082006@gmail.com",
        pass: "ojds wvbr hifo kfhs"

    }

})


const sendOtpEmail = async (toEmail: string, otp: string) => {
    try {

        const MailOptions: MailOptions = {
            from: "Hệ thống Quản lý Trọ",
            to: toEmail,
            subject: 'Mã xác nhận khôi phục mật khẩu',
            html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Khôi phục mật khẩu</h2>
          <p>Bạn vừa yêu cầu đặt lại mật khẩu. Đây là mã xác nhận (OTP) của bạn:</p>
          <h1 style="color: #0056b3; letter-spacing: 5px;">${otp}</h1>
          <p>Mã này sẽ hết hạn trong vòng 5 phút.</p>
          <p><i>Nếu bạn không yêu cầu, vui lòng bỏ qua email này!</i></p>
        </div>
      `,
        }
        const info = await transporter.sendMail(MailOptions);
        console.log('Email đã được gửi thành công: ' + info.response);
        return true;

    } catch (error) {
        console.error('Lỗi khi gửi email: ', error);
        return false;
    }



}
export { sendOtpEmail }