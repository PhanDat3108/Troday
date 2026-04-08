//req đăng kí
interface RegisterReqBody {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
    role?: 'Landlord' | 'Tenant';

}
//form dangnhap
interface LoginReqBody {
    email: string;
    password: string;
}

//tt tra ve khi dang nhap
interface AuthResponse {
    user: {
        id: string;
        email: string;
        fullName: string;
        role: 'Tenant' | 'Landlord' | 'Admin';

    };
    token: string;
}
interface MailOptions {
    from: string
    to: string, // Có thể gửi cho nhiều người: 'a@gmail.com, b@gmail.com'
    subject: string,
    text?: string,
    html?: string
}
interface ResetPasswordReqBody {
    email: string,
    otp: string,
    newpassword: string,
}

export { LoginReqBody, RegisterReqBody, AuthResponse, ResetPasswordReqBody, MailOptions };