# 🌿 WildEco Reserve – AI Wildlife & National Park System

Hệ thống gợi ý vườn quốc gia và nhận diện động vật bằng AI (Gemini), bao gồm frontend React và backend Node.js/Express.

---

## 📋 Yêu cầu cài đặt trước

Trước khi chạy, cần cài sẵn những phần mềm sau:

| Phần mềm | Phiên bản khuyến nghị | Link tải |
|---|---|---|
| **Node.js** | v18+ | https://nodejs.org |
| **MySQL** | v8.0+ | https://dev.mysql.com/downloads/ |
| **Git** | Bất kỳ | https://git-scm.com |

---

## 🚀 Hướng dẫn cài đặt sau khi clone

### Bước 1 – Clone project
```bash
git clone <url-repo-của-bạn>
cd AI-Wildlife-National-Park-Recommendation-System-
```

---

### Bước 2 – Tạo Database MySQL

Mở MySQL Workbench hoặc terminal MySQL và chạy:

```sql
CREATE DATABASE ai_wildlife_national_park_system_db;
```

> Sau đó import file SQL (nếu có) hoặc để backend tự tạo bảng khi chạy.

---

### Bước 3 – Tạo file `.env` cho Backend

Tạo file `.env` ở thư mục gốc (cùng cấp với `server.js`):

```env
PORT=5001

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=ai_wildlife_national_park_system_db

# Gemini AI
GEMINI_API_KEY=your_gemini_api_key_here

# JWT
JWT_SECRET=your_jwt_secret_key_here
```

> 🔑 Lấy Gemini API Key miễn phí tại: https://aistudio.google.com/app/apikey

---

### Bước 4 – Cài dependencies Backend

```bash
# Ở thư mục gốc (nơi có package.json của backend)
npm install
```

---

### Bước 5 – Cài dependencies Frontend

```bash
cd frontend
npm install
cd ..
```

---

### Bước 6 – Chạy toàn bộ hệ thống

```bash
# Chạy CÙNG LÚC cả backend + frontend (1 lệnh duy nhất):
npm run dev:all
```

Hoặc chạy riêng lẻ trong **2 terminal**:

```bash
# Terminal 1 – Backend
npm run dev

# Terminal 2 – Frontend
cd frontend
npm run dev
```

---

## 🌐 Truy cập ứng dụng

| Dịch vụ | URL |
|---|---|
| **Frontend** (React) | http://localhost:5173 |
| **Backend API** | http://localhost:5001 |
| **API Health Check** | http://localhost:5001/ |

---

## 📁 Cấu trúc thư mục

```
AI-Wildlife-National-Park-Recommendation-System-/
│
├── 📁 config/              # Cấu hình DB và Gemini AI
├── 📁 controllers/         # Logic xử lý API
├── 📁 middleware/          # Auth & Upload middleware
├── 📁 models/              # Truy vấn database
├── 📁 routes/              # Định nghĩa API routes
├── 📁 tests/               # Test scripts
│
├── 📁 frontend/            # React + Vite Frontend
│   └── 📁 src/
│       ├── 📁 api/         # Hàm gọi API backend
│       │   ├── apiClient.js
│       │   ├── authApi.js
│       │   ├── chatApi.js
│       │   └── parkApi.js
│       ├── 📁 components/  # Shared components
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   └── AiChatWidget.jsx
│       └── 📁 pages/       # Các trang
│           ├── HomePage.jsx
│           ├── ExplorePage.jsx
│           ├── LoginPage.jsx
│           ├── NewsPage.jsx
│           └── BookingPage.jsx
│
├── server.js               # Entry point Backend
├── .env                    # ⚠️ KHÔNG commit file này!
└── package.json
```

---

## 🗺️ Danh sách các trang

| Trang | Route | Mô tả |
|---|---|---|
| Trang chủ | `/` | Hero, khu bảo tồn, thống kê |
| Khám phá | `/explore` | Bản đồ, hệ sinh thái, động vật |
| Đăng nhập | `/login` | Đăng nhập / Đăng ký |
| Tin tức | `/news` | Tin tức và sự kiện |
| Đặt vé | `/booking` | Đặt vé tham quan online |

---

## 🔌 API Endpoints chính

### Auth
| Method | Endpoint | Mô tả |
|---|---|---|
| POST | `/api/auth/register` | Đăng ký tài khoản |
| POST | `/api/auth/login` | Đăng nhập |
| POST | `/api/auth/logout` | Đăng xuất |

### Parks
| Method | Endpoint | Mô tả |
|---|---|---|
| GET | `/api/parks` | Lấy danh sách vườn |
| GET | `/api/parks/:id` | Chi tiết vườn |

### AI Chat
| Method | Endpoint | Mô tả |
|---|---|---|
| POST | `/api/chat/session` | Tạo phiên chat mới |
| POST | `/api/chat/message` | Gửi tin nhắn text |
| POST | `/api/chat/message-with-image` | Nhận diện động vật qua ảnh |

---

## ⚠️ Lưu ý quan trọng

- File `.env` **KHÔNG được commit** lên Git (đã có trong `.gitignore`)
- **Phải đăng nhập** mới sử dụng được AI Chatbot
- **MySQL phải đang chạy** trước khi start backend
- Frontend proxy `/api/*` → Backend `:5001` (cấu hình sẵn trong `vite.config.js`)

---

## 🛠️ Lệnh hữu ích

```bash
npm run dev:all      # Chạy cả backend + frontend
npm run dev          # Chỉ chạy backend
npm run dev:frontend # Chỉ chạy frontend
npm run start        # Chạy production backend
```

---

*Made with 🌿 by WildEco Reserve Team*
