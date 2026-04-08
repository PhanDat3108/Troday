import axios from 'axios';
import type { AuthResponse, LoginData, RegisterData, ResetPasswordData } from "../types/auth.type";

const API_URL = 'http://localhost:3000/api/auth';

const authService = {
    register: async (userData: RegisterData): Promise<AuthResponse> => {
        try {
            const response = await axios.post<AuthResponse>(`${API_URL}/register`, userData);
            return response.data;
        }
        catch (error) {
            console.error("Lỗi API:", error);

            if (axios.isAxiosError(error)) {
                return error.response?.data || {
                    success: false,
                    message: "Lỗi từ Backend nhưng không có message"
                };
            }
            return {
                success: false,
                message: "Mất kết nối server hoặc lỗi không xác định"
            };
        }
    },

    login: async (userData: LoginData): Promise<AuthResponse> => {
        try {
            const response = await axios.post<AuthResponse>(`${API_URL}/login`, userData);
            return response.data;
        }
        catch (error) {
            console.error("Lỗi API:", error);

            if (axios.isAxiosError(error)) {
                return error.response?.data || {
                    success: false,
                    message: "Lỗi từ Backend nhưng không có message"
                };
            }
            return {
                success: false,
                message: "Mất kết nối server hoặc lỗi không xác định"
            };
        }
    },
    forgotPassword: async (email: string): Promise<AuthResponse> => {
        try {
            const response = await axios.post<AuthResponse>(`${API_URL}/forgot-password`, { email });
            return response.data;

        }
        catch (error) {
            console.log("Lỗi API", error)
            if (axios.isAxiosError(error)) {
                return error.response?.data || {
                    success: false,
                    message: "Lỗi từ Backend nhưng không có message"
                };
            }
            return {
                success: false,
                message: "Mất kết nối server hoặc lỗi không xác định"
            };
        }
    },
    verifyOtp: async (userData: ResetPasswordData): Promise<AuthResponse> => {
        try {
            const response = await axios.post<AuthResponse>(`${API_URL}/forgot-password`, userData);
            return response.data;

        }
        catch (error) {
            console.log("Lỗi API", error)
            if (axios.isAxiosError(error)) {
                return error.response?.data || {
                    success: false,
                    message: "Lỗi từ Backend nhưng không có message"
                };
            }
            return {
                success: false,
                message: "Mất kết nối server hoặc lỗi không xác định"
            };
        }
    },
    resetPassword: async (userData: ResetPasswordData): Promise<AuthResponse> => {
        try {
            const response = await axios.post<AuthResponse>(`${API_URL}/forgot-password`, userData);
            return response.data;

        }
        catch (error) {
            console.log("Lỗi API", error)
            if (axios.isAxiosError(error)) {
                return error.response?.data || {
                    success: false,
                    message: "Lỗi từ Backend nhưng không có message"
                };
            }
            return {
                success: false,
                message: "Mất kết nối server hoặc lỗi không xác định"
            };
        }
    },
}

export { authService }