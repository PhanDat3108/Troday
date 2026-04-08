import React, { useState } from 'react';
import Input from '../components/Input';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom'
import { authService } from '../services/auth.service';
import type { LoginData } from '../types/auth.type';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<LoginData>({
        email: '', password: ''
    })
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const result = await authService.login(formData);
        if ((result).success) {
            alert("Đăng nhập thành công! Chào mừng bạn quay lại.");
            if (result.data?.token) {
                localStorage.setItem('accessToken', result.data.token)
                navigate('/');
            }
        }
        else {
            alert("Lỗi: " + result.message);
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <Input type="email" name="email" placeholder="Email của bạn" value={formData.email} onChange={handleChange} required />
                <Input type="password" name="password" placeholder="Mật khẩu" value={formData.password} onChange={handleChange} required />
                <Button text="Đăng Nhập" type="submit" />
            </form>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/register">Bạn chưa có tài khoản?</Link>
                <span>|</span>
                <Link to="/forgot-password">Bạn quên mật khẩu?</Link>
            </div>
        </div>
    );
}