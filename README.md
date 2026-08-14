# 🌿 WildEco Reserve – AI Wildlife & National Park Recommendation System

Hệ thống gợi ý Vườn quốc gia Việt Nam và Nhận diện động vật hoang dã bằng AI (Google Gemini 3.6 Flash), bao gồm Frontend React (Vite + TailwindCSS) và Backend Node.js/Express (MySQL).

---

## 📋 Yêu cầu hệ thống

Trước khi bắt đầu, hãy đảm bảo máy tính của bạn đã cài đặt:

| Phần mềm | Phiên bản khuyến nghị | Link tải |
|---|---|---|
| **Node.js** | v18.x trở lên | [nodejs.org](https://nodejs.org) |
| **MySQL Server** | v8.0+ | [dev.mysql.com](https://dev.mysql.com/downloads/) |
| **Git** | Bất kỳ | [git-scm.com](https://git-scm.com) |

---

## 🚀 Hướng dẫn cài đặt & Chạy ứng dụng từ A - Z

### 1️⃣ Clone dự án về máy

```bash
git clone <URL_REPOSITORY_CỦA_BẠN>
cd AI-Wildlife-National-Park-Recommendation-System-
```

---

### 2️⃣ Tạo Database MySQL

Mở MySQL Workbench hoặc Terminal MySQL và chạy lệnh SQL sau:

```sql
CREATE DATABASE ai_wildlife_national_park_system_db;
```

---

### 3️⃣ Cấu hình biến môi trường (`.env`) cho Backend

Tạo file `.env` nằm trong thư mục `backend/` (`backend/.env`) với nội dung:

```env
PORT=5001

# Cấu hình MySQL Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=mật_khẩu_mysql_của_bạn
DB_NAME=ai_wildlife_national_park_system_db

# Google Gemini AI API Key
GEMINI_API_KEY=api_key_gemini_của_bạn

# JWT Secret Key
JWT_SECRET=wild_eco_reserve_jwt_secret_key_2026
```

> 🔑 **Lấy Gemini API Key miễn phí tại**: [Google AI Studio](https://aistudio.google.com/app/apikey)

---

### 4️⃣ Cài đặt Dependencies (Thư viện)

Chạy các lệnh sau tại thư mục gốc của dự án để cài đặt gói phụ thuộc cho **Root**, **Backend** và **Frontend**:

```bash
# 1. Cài đặt gói ở thư mục gốc (Root)
npm install

# 2. Cài đặt gói cho Backend
npm install --prefix backend

# 3. Cài đặt gói cho Frontend
npm install --prefix frontend
```

---

### 5️⃣ Chạy toàn bộ hệ thống bằng 1 lệnh duy nhất (`npm run dev:all`)

Tại thư mục gốc dự án (`AI-Wildlife-National-Park-Recommendation-System-`), chạy lệnh:

```bash
npm run dev:all
```

Lệnh này sẽ tự động khởi chạy đồng thời cả **Backend Server (Nodemon)** và **Frontend Client (Vite)**:

- 🟢 **Backend API**: `http://localhost:5001`
- 🌐 **Frontend App**: `http://localhost:5173`

---

## 🌐 Danh sách URL & Tính năng chính

| Dịch vụ | URL | Mô tả |
|---|---|---|
| **Trang chủ Frontend** | [http://localhost:5173](http://localhost:5173) | Khám phá Vườn quốc gia Việt Nam, Tin tức, Đặt vé |
| **Trợ lý AI (Chatbot)** | Nút floating chat ở góc dưới bên phải tất cả các trang | Hỏi đáp Vườn quốc gia Việt Nam & Nhận diện động vật qua ảnh |
| **Backend API Health Check** | [http://localhost:5001/](http://localhost:5001/) | Kiểm tra trạng thái hoạt động của Backend API |

---

## 🛠️ Các lệnh hữu ích khác

| Lệnh | Mô tả |
|---|---|
| `npm run dev:all` | **Chạy đồng thời cả Backend + Frontend** (Khuyên dùng) |
| `npm run dev:backend` | Chỉ chạy riêng server Backend |
| `npm run dev:frontend` | Chỉ chạy riêng ứng dụng Frontend |

---

## 📁 Cấu trúc thư mục dự án

```
AI-Wildlife-National-Park-Recommendation-System-/
│
├── 📁 backend/                    # Node.js + Express API Backend
│   ├── 📁 config/                 # Cấu hình DB & Google Gemini AI
│   ├── 📁 controllers/            # Controller xử lý logic Chat & Auth
│   ├── 📁 middleware/             # Auth JWT & Multer upload ảnh
│   ├── 📁 models/                 # Truy vấn Database MySQL
│   ├── 📁 routes/                 # Định nghĩa các API routes
│   ├── server.js                  # Entry point Backend
│   ├── .env                       # File cấu hình biến môi trường (Không commit)
│   └── package.json
│
├── 📁 frontend/                   # React + Vite + TailwindCSS Frontend
│   ├── 📁 src/
│   │   ├── 📁 api/                # Gọi API backend (Axios)
│   │   ├── 📁 components/         # Navbar, Footer, AiChatWidget (Chatbox AI toàn cục)
│   │   ├── 📁 pages/              # Trang chủ, Cúc Phương, U Minh Thượng, Map...
│   │   ├── App.jsx                # Router & Layout chính
│   │   └── index.css              # Custom Tailwind CSS & Chat Markdown styling
│   └── package.json
│
├── README.md                      # Hướng dẫn dự án
└── package.json                   # Orchestrator khởi chạy npm run dev:all
```

---

*Chúc bạn trải nghiệm và phát triển ứng dụng **WildEco Reserve** thành công! 🌿*
