# Personal Task Manager

A full-stack task management application built for the Studio Graphene Full Stack Developer Assessment (Exercise 1).

🔗 **Live Demo:** [your-vercel-url.vercel.app](https://sg-assessment-orpin.vercel.app/)
🔗 **Backend API:** [sg-assessment-backend.onrender.com](https://sg-assessment-backend.onrender.com)

---

## Tech Stack

| Technology | Purpose | Why |
|---|---|---|
| React + Vite | Frontend UI | Fast dev server, modern React setup |
| Tailwind CSS | Styling | Utility-first, rapid UI development |
| Axios | HTTP requests | Cleaner API than fetch, auto JSON parsing |
| Node.js + Express | Backend API | Simple, lightweight REST API |
| CORS | Cross-origin | Allows frontend to talk to backend |
| dotenv | Config | Environment variable management |

---

## Features

- ✅ Add tasks with title (required), description, and due date (optional)
- ✅ View all tasks sorted by creation date (newest first)
- ✅ Toggle tasks complete/incomplete
- ✅ Edit task title, description, and due date inline
- ✅ Delete tasks with confirmation prompt
- ✅ Filter by All, Active, Completed
- ✅ Active vs Completed count on screen
- ✅ Overdue tasks highlighted in red with ⚠️ indicator
- ✅ Empty state UI when no tasks exist

---

## How to Run Locally

### Prerequisites
- Node.js v18+

### 1. Clone the repository
```bash
git clone https://github.com/NikhilRautela/sg-assessment.git
cd sg-assessment
```

### 2. Start the backend
```bash
cd server
npm install
npm run dev
```
Server runs on `http://localhost:5000`

### 3. Start the frontend
Open a new terminal:
```bash
cd client
npm install
npm run dev
```
App runs on `http://localhost:5173`

---

## API Documentation

### Base URL
`http://localhost:5000` (local) or `https://sg-assessment-backend.onrender.com` (production)

| Method | Endpoint | Request Body | Response |
|---|---|---|---|
| GET | `/api/tasks` | — | Array of all tasks sorted newest first |
| POST | `/api/tasks` | `{ title, description?, dueDate? }` | Created task object |
| PUT | `/api/tasks/:id` | `{ title?, description?, dueDate? }` | Updated task object |
| PATCH | `/api/tasks/:id/toggle` | — | Updated task with toggled completed status |
| DELETE | `/api/tasks/:id` | — | `{ message: 'Task deleted' }` |

### Task Object Shape
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "dueDate": "2026-06-15",
  "completed": false,
  "createdAt": "2026-06-11T10:30:00.000Z"
}
```

---

## Project Structure
```
sg-assessment/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx     # Add new task form
│   │   │   ├── TaskItem.jsx     # Individual task card with edit/delete
│   │   │   ├── TaskList.jsx     # Task list with empty state
│   │   │   └── FilterBar.jsx    # All/Active/Completed filter buttons
│   │   ├── App.jsx              # Root component, state management, API calls
│   │   └── main.jsx             # Entry point
│   └── package.json
│
├── server/                  # Node.js backend
│   ├── index.js             # Express server, all API routes, in-memory storage
│   └── package.json
│
└── README.md
```
