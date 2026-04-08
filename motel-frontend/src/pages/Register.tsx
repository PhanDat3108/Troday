import React, { useState } from 'react';
import Input from '../components/Input';
import { Button } from '../components/Button';
import Select from '../components/Select';
import { authService } from '../services/auth.service';
import type { RegisterData } from '../types/auth.type';
import { Link } from 'react-router-dom'
import Header from '../components/Header';


export default function Register() {
    // usestate chứa input hoặc select
    const [formData, setFormData] = useState<RegisterData>({
        fullName: '',
        email: '',
        password: '',
        phone: '',
        role: 'Tenant',
    });
    // gán dữ liệu vào form data ở usestate kia
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    // xử lý submit ,bấm submit thì preventd.. để khỏi loadlaji ma vẫn chuyển tt đc, truyền data qua backend qua  hàm auth service để bắn về bên backend 
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const response = await authService.register(formData)
        if (response.success) {
            alert(`Đăng kí thành công với vai trò : ${formData.role === 'Landlord' ? 'Chủ Trọ' : 'Người Thuê'}`);

            if (response.data?.token) {
                localStorage.setItem('accessToken', response.data.token)

            }
        } else {
            alert("Lỗi: " + response.message);
        }
    };
    return (
        <div>
            <Header></Header>
            <h2 > Đăng kí tài khoản </h2>
            <form onSubmit={handleSubmit}>
                <Input type="text" name="fullName" placeholder="Họ và tên" value={formData.fullName} onChange={handleChange} required />
                <Input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <Input type="password" name="password" placeholder="Mật khẩu" value={formData.password} onChange={handleChange} required />
                <Input type="text" name="phone" placeholder="Số điện thoại" value={formData.phone} onChange={handleChange} />

                <Select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    options={[
                        { value: 'Tenant', label: 'Tôi là Người thuê phòng' },
                        { value: 'Landlord', label: 'Tôi là Chủ nhà trọ' }
                    ]}
                />

                <Button text="Xác nhận Đăng ký" type="submit" />
            </form>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <Link to="/login">Bạn đã có tài khoản?</Link>

            </div>
        </div>
    )

}

