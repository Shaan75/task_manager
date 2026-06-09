# Tasklight — MERN Task Manager

A full-stack task management app built with the **MERN** stack (MongoDB, Express, React, Node).
Register, log in, and manage your tasks with create / edit / delete / toggle, plus search,
filtering, sorting, and pagination — all behind JWT-protected APIs.

> **Theme:** a calm "desk at night" dark UI — deep ink surfaces, a warm coral accent for actions,
> soft teal for completed tasks. Built mobile-first with keyboard focus states and reduced-motion support.

---

## ✨ Features

| Area | What's included |
|------|-----------------|
| **Auth** | Register, login, logout · JWT (7-day) · bcrypt-hashed passwords · auto-logout on token expiry |
| **Tasks** | Create, read, update, delete · toggle pending ↔ completed (optimistic UI) |
| **Frontend** | React 18 functional components + hooks · React Router · responsive UI · client-side form validation · toast notifications |
| **Backend** | RESTful API · Express · `protect` JWT middleware · centralized error handler · `express-validator` |
| **Bonus** | 🔍 Search (title + description) · 🏷 Status filter · ↕ Sort · 📄 Pagination · live progress stats |

---

## 🧱 Tech Stack

**Frontend:** React 18, Vite, React Router 6, Axios, Tailwind CSS, react-hot-toast
**Backend:** Node.js, Express 4, Mongoose 8, JSON Web Token, bcryptjs, express-validator
**Database:** MongoDB (local or Atlas)

---

## 📁 Project Structure

```
task-manager/
├── backend/
│   ├── config/db.js              # Mongo connection
│   ├── models/                   # User, Task schemas
│   ├── middleware/               # auth (JWT), error handler + validator
│   ├── controllers/              # auth + task logic
│   ├── routes/                   # /api/auth, /api/tasks
│   ├── server.js                 # app entry
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/axios.js           # axios instance + JWT interceptor
    │   ├── context/AuthContext.jsx
    │   ├── components/            # Navbar, TaskForm, TaskItem, Toolbar, etc.
    │   ├── pages/                 # Login, Register, Dashboard
    │   └── App.jsx
    └── .env.example
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally **or** a MongoDB Atlas connection string

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env        # then edit values (see below)
npm run dev                 # starts on http://localhost:5000
```

`.env` values:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
JWT_SECRET=<long random string>
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env        # VITE_API_URL=http://localhost:5000/api
npm run dev                 # starts on http://localhost:5173
```

Open **http://localhost:5173**, register an account, and you're in.

> The Vite dev server also proxies `/api` to `localhost:5000`, so the app works
> even if you leave `VITE_API_URL` unset.

---

## 🔌 API Reference

Base URL: `http://localhost:5000/api`

### Auth
| Method | Endpoint | Body | Auth |
|--------|----------|------|------|
| POST | `/auth/register` | `{ name, email, password }` | — |
| POST | `/auth/login` | `{ email, password }` | — |
| GET | `/auth/me` | — | ✅ |

### Tasks (all protected — send `Authorization: Bearer <token>`)
| Method | Endpoint | Notes |
|--------|----------|-------|
| GET | `/tasks` | Query: `search`, `status` (`all`/`pending`/`completed`), `sort` (`newest`/`oldest`/`title`), `page`, `limit`. Returns `{ tasks, stats, pagination }` |
| POST | `/tasks` | `{ title, description?, status? }` |
| GET | `/tasks/:id` | Single task |
| PUT | `/tasks/:id` | Update any field |
| PATCH | `/tasks/:id/toggle` | Flip pending ↔ completed |
| DELETE | `/tasks/:id` | Delete |

### Data models

```js
// User
{ name: String, email: String (unique), password: String (hashed) }

// Task
{ title: String, description: String, status: 'pending' | 'completed', userId: ObjectId }
```

---

## 🔒 Security Notes
- Passwords hashed with bcrypt (salt rounds = 10) and never returned in responses (`select: false`).
- Every task query is scoped to `req.user._id`, so users can only touch their own tasks.
- JWT verified on each protected request; frontend auto-logs-out on 401.

---

## 📸 Screenshots / Demo
_Add your screenshots or a demo video link here:_
- Login / Register
- Dashboard (empty state)
- Dashboard with tasks + filters
- Add / edit modal

---

## ☁️ Deployment (bonus)
- **Backend:** Render / Railway — set the same env vars; use a MongoDB Atlas URI.
- **Frontend:** Vercel / Netlify — set `VITE_API_URL` to your deployed API URL, build with `npm run build`.

---

## License
MIT — free to use and adapt.
