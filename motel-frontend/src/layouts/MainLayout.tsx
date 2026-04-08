import { Outlet } from 'react-router-dom';
// 1. Sửa dòng này: Import Header thay vì Navbar
import Header from '../components/Header';

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* 2. Đặt Header lên trên cùng */}
            <Header />

            {/* Phần nội dung chính */}
            {/* Thêm padding-top để nội dung không bị cái Header (fixed-top) đè mất nhé */}
            <main style={{ paddingTop: '80px', maxWidth: '1200px', margin: '0 auto' }}>
                <Outlet />
            </main>
        </div>
    );
}