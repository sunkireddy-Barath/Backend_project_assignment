# Frontend Setup Instructions

## Quick Start

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running at `http://localhost:4000`

## Environment Configuration

The `.env` file is already created with:
```
VITE_API_BASE_URL=http://localhost:4000
```

If your backend is running on a different port, update this value.

## Features Implemented

✅ **Authentication**
- User registration with role selection (USER/ADMIN)
- User login with JWT token storage
- Protected routes (redirects to login if not authenticated)
- Auto-redirect if already logged in

✅ **Task Management**
- View all tasks (admin sees all, users see their own)
- Create new tasks
- Edit existing tasks
- Delete tasks (admin only)
- Task status management (pending, in-progress, completed)

✅ **UI/UX**
- Modern Tailwind CSS design
- Responsive layout
- Success/error message display
- Loading states
- Modal forms for task creation/editing

✅ **Security**
- JWT token stored in localStorage
- Automatic token inclusion in API requests
- Role-based UI (delete button only for admins)

## Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── LoginPage.jsx      # Login form
│   │   ├── RegisterPage.jsx   # Registration form
│   │   └── Dashboard.jsx      # Main task management page
│   ├── components/
│   │   ├── TaskForm.jsx        # Create/Edit task modal
│   │   └── TaskList.jsx        # Task list display
│   ├── context/
│   │   └── AuthContext.jsx    # JWT & user state management
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind CSS imports
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .env
```

## Usage Flow

1. **Register**: Go to `/register` and create an account
2. **Login**: Go to `/login` and sign in
3. **Dashboard**: Automatically redirected to `/dashboard` after login
4. **Create Task**: Click "Create Task" button
5. **Edit Task**: Click "Edit" on any task
6. **Delete Task**: Admins see "Delete" button on all tasks

## API Integration

All API calls are made to:
- Base URL: `http://localhost:4000` (configurable via `.env`)
- Endpoints:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `GET /api/tasks`
  - `POST /api/tasks`
  - `PUT /api/tasks/:id`
  - `DELETE /api/tasks/:id` (Admin only)

## Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` directory.

## Troubleshooting

**Issue**: Cannot connect to backend
- Ensure backend is running at `http://localhost:4000`
- Check `.env` file has correct `VITE_API_BASE_URL`

**Issue**: CORS errors
- Backend should have CORS enabled (already configured)

**Issue**: JWT token not working
- Clear localStorage and login again
- Check browser console for errors

