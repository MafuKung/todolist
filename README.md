# 📋 ToDoList — Full Stack Assignment

ToDoList เป็นเว็บแอปพลิเคชันจัดการงาน (Task Management) ที่พัฒนาโดยใช้ **Next.js** (Frontend) และ **NestJS** (Backend) พร้อมฐานข้อมูล **PostgreSQL** ทำงานผ่าน **Docker Compose** เพื่อความสะดวกในการรันและพัฒนา

## 🚀 Tech Stack

### Frontend
- **Next.js 15 (App Router)** + **TypeScript**
- **Tailwind CSS** สำหรับการตกแต่ง UI
- ESLint สำหรับโค้ดมาตรฐาน
- Import alias: `@/`

### Backend
- **NestJS** + **TypeScript**
- **Prisma ORM** จัดการฐานข้อมูล
- **@nestjs/swagger** สำหรับ API docs
- **ValidationPipe** ด้วย `class-validator` / `class-transformer`

### Database
- **PostgreSQL 16**

### Infrastructure / Runtime
- **Docker Compose** (Dev mode)  
  3 services:
  - `db` (Postgres)
  - `backend` (NestJS)
  - `frontend` (Next.js)
- Volume mount + bind `0.0.0.0`

---

## 📂 โครงสร้างโปรเจกต์

```
.
├── backend/              # NestJS API
│   ├── prisma/            # Prisma schema
│   ├── src/
│   │   ├── tasks/         # Task Module
│   │   └── main.ts
│   └── package.json
│
├── frontend/             # Next.js App
│   ├── src/
│   │   ├── app/           # App Router pages
│   │   ├── components/    # UI Components
│   │   └── lib/api.ts     # API Client
│   └── package.json
│
└── docker-compose.yml
```

---

## ⚙️ การติดตั้งและรัน

### 1️⃣ Clone Repository
```bash
git clone <repo-url>
cd todolist
```

### 2️⃣ รันด้วย Docker Compose
```bash
docker compose up --build
```

ระบบจะรัน:
- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend: [http://localhost:3001](http://localhost:3001)
- API Docs: [http://localhost:3001/docs](http://localhost:3001/docs)

---

## 📌 Environment Variables

### Frontend (`frontend/.env`)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Backend (`backend/.env`)
```
DATABASE_URL=postgresql://postgres:postgres@db:5432/todo?schema=public
PORT=3001
```

---

## 🛠 API Overview

| Method | Endpoint      | Description        |
|--------|--------------|--------------------|
| GET    | `/tasks`     | ดึงรายการงานทั้งหมด (รองรับ filter/sort) |
| POST   | `/tasks`     | สร้างงานใหม่ |
| GET    | `/tasks/:id` | ดึงงานตาม ID |
| PATCH  | `/tasks/:id` | อัปเดตงาน |
| DELETE | `/tasks/:id` | ลบงาน |

---

## ✨ Features
- เพิ่ม, ลบ, แก้ไขงาน
- เปลี่ยนสถานะ (Pending / Done)
- ตั้ง Deadline พร้อม Badge แสดงสถานะ (Overdue / Due soon / วันที่)
- Filter และ Sort รายการงาน
- UI รองรับ Dark mode

---

## 📷 ตัวอย่างหน้าจอ

![alt text](image.png)