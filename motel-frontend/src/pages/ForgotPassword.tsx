import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import { Button } from '../components/Button';
import { authService } from '../services/auth.service';
import { Link } from 'react-router-dom'

export default function ForgotPassword() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        email: "",
        otp: "",
        newpassword: "",
    })
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
    const handleSendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const result = await authService.forgotPassword(formData.email);
        if (result.success) {
            alert("Đã gửi mã OTP đến email của bạn!");
            setStep(2);
        } else {
            alert(result.message);
        }
    };
    const handleVerifyOtp = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const result = await authService.verifyOtp(formData);
        if (result.success) {
            alert("OTP chính xác");
            setStep(3);
        } else {
            alert(result.message);
        }

    }
    const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const result = await authService.resetPassword(formData);
        if (result.success) {
            alert("Mật khẩu mới đã được cập nhật");
            navigate("/login")
        } else {
            alert(result.message);
        }

    }
    return (
        <div className='"forgot-password-container"'>
            {step === 1 && (
                <form onSubmit={handleSendEmail}>
                    <Input type="email" name='email' placeholder='abc@gmail.com' value={formData.email} onChange={handleChange}></Input>
                    <Button type='submit' text='Send'></Button>
                    <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                        <Link to="/register">Bạn chưa có tài khoản?</Link>
                        <span>|</span>
                        <Link to="/login">Bạn nhớ ra mật khẩu?</Link>
                    </div>
                </form>

            )}
            {step === 2 && (
                <form onSubmit={handleVerifyOtp}>
                    <Input type="otp" name='otp' placeholder='123456' value={formData.otp} onChange={handleChange}></Input>
                    <Button type='submit' text='Send'></Button>
                    <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                        <Link to="/register">Bạn chưa có tài khoản?</Link>
                        <span>|</span>
                        <Link to="/login">Bạn nhớ ra mật khẩu?</Link>
                    </div>
                </form>
            )}
            {step === 3 && (
                <form onSubmit={handleResetPassword}>
                    <Input type="password" name='newpassword' placeholder='123456@qwe' value={formData.newpassword} onChange={handleChange}></Input>
                    <Button type='submit' text='Send'></Button>
                    <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                        <Link to="/register">Bạn chưa có tài khoản?</Link>
                        <span>|</span>
                        <Link to="/login">Bạn nhớ ra mật khẩu?</Link>
                    </div>
                </form>
            )}
        </div>
    )
}