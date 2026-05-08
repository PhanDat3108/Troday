// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import các Ngôi nhà (Pages) của bạn vào đây
import Register from './pages/Register';
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword';
import PropertyManager from './pages/PropertyManager';
import PropertyList from './pages/PropertyList';
export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Navigate to="/" />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/property-manage" element={<PropertyManager />} />
        <Route path="/property-list" element={<PropertyList />} />



        <Route path="*" element={<h2 style={{ textAlign: 'center', marginTop: '50px' }}>404 - Trang không tồn tại!</h2>} />

      </Routes>

    </BrowserRouter>
  );
}