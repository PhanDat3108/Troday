# Motel Management Application

Ứng dụng quản lý khách sạn / nhà trọ hiện đại được xây dựng bằng React TypeScript (Frontend) và Express Node.js (Backend).

## Cấu trúc dự án

```
├── backend/              # Express API server
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── controllers/ # Request handlers
│   │   ├── routes/      # API routes
│   │   ├── services/    # Business logic
│   │   ├── middleware/  # Custom middleware
│   │   └── types/       # TypeScript types
│   └── package.json
│
├── motel-frontend/      # React + Vite frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   ├── types/       # TypeScript types
│   │   └── styles/      # CSS files
│   └── package.json
│
└── docker-compose.yml   # Docker configuration
```

## Cài đặt

### Yêu cầu
- Node.js >= 16
- npm hoặc yarn
- MySQL 8.0+

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update .env with your database credentials
npm run dev
```

Server sẽ chạy tại: `http://localhost:3000`

### Frontend Setup

```bash
cd motel-frontend
npm install
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:5173` (hoặc cổng khác nếu 5173 đang được dùng)

### Chạy cả hai cùng lúc

Từ thư mục backend:
```bash
npm run dev:all
```

## Lệnh chính

### Backend
- `npm run dev` - Chạy development server với auto-reload
- `npm run build` - Build production
- `npm test` - Chạy tests

### Frontend
- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run preview` - Xem preview build
- `npm run lint` - Kiểm tra linting

## Công nghệ sử dụng

### Backend
- Express.js - Web framework
- MySQL2 - Database driver
- JsonWebToken - Authentication
- Bcrypt - Password hashing
- Nodemailer - Email service

### Frontend
- React 19
- TypeScript
- Vite - Build tool
- Tailwind CSS - Styling
- Ant Design - UI components
- React Router - Routing

## Biến môi trường

Xem `.env.example` để biết danh sách các biến cần cấu hình.

## Git Workflow

Trước khi push:
1. Kiểm tra git status: `git status`
2. Tất cả file không cần thiết đã được gitignore
3. Commit: `git commit -m "message"`
4. Push: `git push origin main`

## Liên hệ

Cho bất kỳ câu hỏi nào, vui lòng liên hệ...
