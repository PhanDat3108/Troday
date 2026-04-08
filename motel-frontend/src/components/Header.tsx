import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';


export default function Header() {
    const navigate = useNavigate();
    const [isScroll, setIsScroll] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScroll(true)
            }
            else {
                setIsScroll(false)
            }

        };
        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    },
        []

    )

    return (
        <header className={`fixed z-50 flex justify-between items-center px-8 transition-all duration-300 ease-in-out ${isScroll
            ? 'top-4 left-4 right-4 py-2 bg-white/70 backdrop-blur-md rounded-full shadow-md'
            : 'top-0 left-0 right-0 py-4 bg-white rounded-none shadow-sm'
            }`}
        >
            <div>
                <Link to="/" className="text-xl font-bold text-black-600 no-underline hover:text-blue-800">
                    <h4>TroDay</h4>
                </Link>
            </div>

            <nav className="hidden md:block">
                <ul className="flex items-center gap-5 text-sm font-medium text-gray-700">
                    <li><Link to="/" className="no-underline">Trangchủ</Link></li>
                    <li><Link to="/phong-tro" >Phòng trọ</Link></li>
                    <li><Link to="/gioi-thieu" >Gii thiệu</Link></li>

                    <li className="relative group">
                        <button type="button" className="flex items-center " >
                            Quản lý
                        </button>

                        <ul className="hidden absolute top-full left-0 bg-white shadow border mt-2 p-2 w-40 rounded">
                            <li><Link to="/quan-ly/nha-tro" className="block py-1 hover:bg-gray-50">Quản lý khu trọ</Link></li>
                            <li><Link to="/quan-ly/hoa-don" className="block py-1 hover:bg-gray-50">Chốt điện nước</Link></li>
                        </ul>
                    </li>

                    <li><Link to="/lien-he" >Liên hệ</Link></li>
                </ul>
            </nav>

            {/* 3. NÚT ĐĂNG NHẬP: Bọc Link ra ngoài Button, chỉnh nút nhỏ lại (px-4 py-1.5, text-sm) */}
            <div className="hidden md:flex items-center">
                <Link to="/login">
                    <button type="button" className="bg-blue-600 text-white text-sm font-medium px-4 py-1.5 rounded-md hover:bg-blue-700 transition">
                        Đăng nhập
                    </button>
                </Link>
            </div>

            {/* NÚT MENU MOBILE: Chỉ hiện trên điện thoại (md:hidden) */}
            <button type="button" className="md:hidden text-sm font-bold text-gray-700">
                Menu
            </button>

        </header>
    )
}