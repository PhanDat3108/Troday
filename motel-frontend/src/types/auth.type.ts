

interface RegisterData {
    email: string;
    password: string;
    fullName: string;
    phone: string;
    role: 'Tenant' | 'Landlord'
}
interface LoginData {
    email: string;
    password: string;
}
export interface User {
    id: string;
    email: string;
    fullName: string;
    role: string;
}

export interface AuthData {
    user: User;
    token: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    data?: AuthData;
}
export interface ResetPasswordData {
    email: string;
    otp?: string;
    newpassword?: string;
}
export type { RegisterData, LoginData }