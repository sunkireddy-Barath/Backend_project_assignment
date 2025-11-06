# Task Management App (JWT + PostgreSQL + Prisma + Express + React)

A full-stack task management system built with Node.js, Express, Prisma ORM, PostgreSQL (hosted on Railway), and a React frontend. Includes JWT authentication and role-based access control.

## 🎯 Features

- 🔐 **Register/Login with JWT** - Secure authentication with JSON Web Tokens
- ✅ **CRUD Operations on Tasks** - Create, Read, Update, and Delete tasks
- 🛡️ **Protected Routes with Middleware** - JWT authentication and role-based authorization
- 🚀 **Deployed Backend on Railway** - PostgreSQL database hosted on Railway
- 🎨 **Frontend Built with React + Tailwind** - Modern, responsive UI with Tailwind CSS
- 👥 **Role-Based Access Control** - Admin and User roles with different permissions
- 📝 **Input Validation** - Server-side validation using express-validator
- 📚 **Swagger API Documentation** - Interactive API documentation at `/api-docs`

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Prisma** - ORM for database management
- **PostgreSQL** - Database (hosted on Railway)
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **express-validator** - Input validation
- **Swagger** - API documentation

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router DOM** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling

## 📁 Project Structure

```
Project_Assignment/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── taskRoutes.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── taskController.js
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorHandler.js
│   │   ├── utils/
│   │   │   └── validation.js
│   │   └── app.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskList.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL database (or Railway account)

### Backend Setup

1. **Navigate to project root:**
   ```bash
   cd Project_Assignment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://postgres:password@host:port/database?schema=public"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   PORT=4000
   ```

4. **Run database migrations:**
   ```bash
   npx prisma migrate deploy
   ```

5. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The backend will be available at `http://localhost:4000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the frontend directory:
   ```env
   VITE_API_BASE_URL=http://localhost:4000
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:3000`

## 📡 API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "USER" // or "ADMIN"
  }
  ```

#### Login
- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:** Returns JWT token and user data

### Tasks (Protected - JWT Required)

#### Get All Tasks
- **GET** `/api/tasks`
- **Headers:** `Authorization: Bearer <token>`
- **Response:** 
  - Admin: Returns all tasks
  - User: Returns only own tasks

#### Create Task
- **POST** `/api/tasks`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "title": "Complete project",
    "description": "Finish the backend API",
    "status": "pending" // "pending", "in-progress", or "completed"
  }
  ```

#### Get Task by ID
- **GET** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`

#### Update Task
- **PUT** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "title": "Updated title",
    "description": "Updated description",
    "status": "completed"
  }
  ```

#### Delete Task (Admin Only)
- **DELETE** `/api/tasks/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Note:** Only users with ADMIN role can delete tasks

## 🗄️ Database Schema

### User Model
- `id` (Int, Primary Key, Auto-increment)
- `name` (String)
- `email` (String, Unique)
- `password` (String, Hashed with bcrypt)
- `role` (Enum: USER, ADMIN)
- `createdAt` (DateTime)

### Task Model
- `id` (Int, Primary Key, Auto-increment)
- `title` (String)
- `description` (String, Optional)
- `status` (String, Default: "pending")
- `userId` (Int, Foreign Key to User)
- `createdAt` (DateTime)

## 🔐 Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Frontend stores token in localStorage
4. Token is included in Authorization header for protected routes
5. Backend validates token and extracts user information
6. Role-based access control is applied

## 🧪 Testing

### Using the Frontend

1. **Register a new user:**
   - Navigate to `/register`
   - Fill in the form and select role (USER or ADMIN)
   - Submit to create account

2. **Login:**
   - Navigate to `/login`
   - Enter email and password
   - JWT token is saved in localStorage

3. **Access Dashboard:**
   - After login, redirected to `/dashboard`
   - View all tasks (admin sees all, user sees own)

4. **Create Task:**
   - Click "Create Task" button
   - Fill in title, description, and status
   - Submit to create

5. **Edit Task:**
   - Click "Edit" on any task
   - Modify fields and save

6. **Delete Task:**
   - Admin users see "Delete" button
   - Click to delete task

### Using Postman

Import the `postman_collection.json` file into Postman for easy API testing.

**Testing Steps:**
1. Register a user via `POST /api/auth/register`
2. Login via `POST /api/auth/login` and copy the JWT token
3. Set the token in Postman's Authorization header (Bearer Token)
4. Test all task endpoints

## 📚 API Documentation

Once the backend is running, visit:
- **Swagger UI**: `http://localhost:4000/api-docs`

## 🔒 Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token-based authentication
- Input validation on all endpoints
- Role-based authorization
- CORS enabled for frontend integration
- Protected routes with middleware

## 🎨 Frontend Features

- **Responsive Design** - Works on desktop and mobile
- **Modern UI** - Clean Tailwind CSS styling
- **Real-time Updates** - Tasks update immediately after operations
- **Error Handling** - User-friendly error messages
- **Loading States** - Visual feedback during API calls
- **Protected Routes** - Automatic redirect to login if not authenticated

## 📝 Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://postgres:password@host:port/database?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=4000
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:4000
```

## 🚀 Deployment

### Backend Deployment (Railway)

1. Connect your repository to Railway
2. Set environment variables in Railway dashboard
3. Railway will automatically deploy and run migrations

### Frontend Deployment

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy the `dist` folder to your hosting service (Vercel, Netlify, etc.)

## 📦 Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🐛 Troubleshooting

### Backend Issues

**Database Connection Error:**
- Verify DATABASE_URL in `.env` is correct
- Ensure PostgreSQL is running
- Check Railway database credentials

**JWT Token Invalid:**
- Verify JWT_SECRET is set correctly
- Check token expiration (default: 7 days)
- Ensure token is included in Authorization header

### Frontend Issues

**Cannot Connect to Backend:**
- Verify backend is running on port 4000
- Check VITE_API_BASE_URL in `.env`
- Ensure CORS is enabled on backend

**JWT Token Not Working:**
- Clear localStorage and login again
- Check browser console for errors
- Verify token format in Network tab

## 📄 License

ISC

## 👨‍💻 Author

Full-stack Task Management Application

---

**Note:** Make sure both backend and frontend are running for the full application to work. The backend must be running before starting the frontend.
