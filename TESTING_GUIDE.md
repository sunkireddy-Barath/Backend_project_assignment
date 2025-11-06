# Testing Guide

## 🧪 Testing Checklist

### ✅ Backend Testing

#### 1. Database Connection
- [ ] Verify PostgreSQL connection to Railway
- [ ] Run `npx prisma migrate deploy` successfully
- [ ] Verify tables are created (User, Task)

#### 2. Authentication Endpoints

**Register User:**
```bash
POST http://localhost:4000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "role": "USER"
}
```
- [ ] Returns 201 status code
- [ ] Returns user data without password
- [ ] Password is hashed in database

**Login:**
```bash
POST http://localhost:4000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```
- [ ] Returns 200 status code
- [ ] Returns JWT token
- [ ] Returns user data

#### 3. Task Endpoints (Protected)

**Get All Tasks:**
```bash
GET http://localhost:4000/api/tasks
Authorization: Bearer <JWT_TOKEN>
```
- [ ] Returns 200 status code
- [ ] User sees only own tasks
- [ ] Admin sees all tasks

**Create Task:**
```bash
POST http://localhost:4000/api/tasks
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "title": "Test Task",
  "description": "Test Description",
  "status": "pending"
}
```
- [ ] Returns 201 status code
- [ ] Task is created with correct userId
- [ ] Returns task data

**Update Task:**
```bash
PUT http://localhost:4000/api/tasks/1
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "title": "Updated Task",
  "status": "completed"
}
```
- [ ] Returns 200 status code
- [ ] Task is updated correctly
- [ ] User can only update own tasks (unless admin)

**Delete Task (Admin Only):**
```bash
DELETE http://localhost:4000/api/tasks/1
Authorization: Bearer <JWT_TOKEN>
```
- [ ] Returns 200 status code (for admin)
- [ ] Returns 403 status code (for regular user)
- [ ] Task is deleted from database

### ✅ Frontend Testing

#### 1. Authentication Flow

**Register:**
- [ ] Navigate to `/register`
- [ ] Fill in form (name, email, password, role)
- [ ] Submit form
- [ ] Redirects to `/login` after successful registration
- [ ] Error messages display for validation errors

**Login:**
- [ ] Navigate to `/login`
- [ ] Enter email and password
- [ ] Submit form
- [ ] JWT token is saved in localStorage
- [ ] User data is saved in localStorage
- [ ] Redirects to `/dashboard` after successful login
- [ ] Error messages display for invalid credentials

**Auto-redirect:**
- [ ] If already logged in, redirects to `/dashboard` from `/login`
- [ ] If already logged in, redirects to `/dashboard` from `/register`

#### 2. Protected Routes

**Dashboard Access:**
- [ ] Without token: redirects to `/login`
- [ ] With valid token: shows dashboard
- [ ] Shows user name and role in navbar
- [ ] Logout button works and clears localStorage

#### 3. Task Management

**View Tasks:**
- [ ] Tasks are displayed correctly
- [ ] Status badges show correct colors
- [ ] User sees only own tasks
- [ ] Admin sees all tasks

**Create Task:**
- [ ] Click "Create Task" button
- [ ] Modal form opens
- [ ] Fill in title, description, status
- [ ] Submit form
- [ ] Task is created and appears in list
- [ ] Modal closes after successful creation

**Edit Task:**
- [ ] Click "Edit" on a task
- [ ] Modal form opens with task data
- [ ] Modify fields
- [ ] Submit form
- [ ] Task is updated in list
- [ ] Modal closes after successful update

**Delete Task:**
- [ ] Admin sees "Delete" button on all tasks
- [ ] Regular user does NOT see "Delete" button
- [ ] Click "Delete" button
- [ ] Confirmation dialog appears
- [ ] Task is deleted from list
- [ ] Only admins can delete tasks

#### 4. JWT Token Management

**Token Storage:**
- [ ] JWT token is saved in localStorage after login
- [ ] Token is included in Authorization header for API calls
- [ ] Token persists after page refresh
- [ ] Logout clears token from localStorage

**Token Validation:**
- [ ] Invalid token redirects to login
- [ ] Expired token redirects to login
- [ ] Missing token redirects to login

### ✅ Integration Testing

#### 1. Full User Flow

1. **Register → Login → Dashboard:**
   - [ ] Register new user
   - [ ] Login with credentials
   - [ ] Access dashboard
   - [ ] Create task
   - [ ] Edit task
   - [ ] View tasks

2. **Admin Flow:**
   - [ ] Register as ADMIN
   - [ ] Login as ADMIN
   - [ ] See all tasks (from all users)
   - [ ] Delete any task
   - [ ] Create, edit, delete tasks

3. **User Flow:**
   - [ ] Register as USER
   - [ ] Login as USER
   - [ ] See only own tasks
   - [ ] Cannot delete tasks (no delete button)
   - [ ] Can create and edit own tasks

### ✅ Error Handling

**Backend:**
- [ ] Validation errors return 400 status
- [ ] Authentication errors return 401 status
- [ ] Authorization errors return 403 status
- [ ] Not found errors return 404 status
- [ ] Server errors return 500 status

**Frontend:**
- [ ] Error messages display correctly
- [ ] Network errors show user-friendly messages
- [ ] Loading states show during API calls
- [ ] Forms validate before submission

### ✅ Security Testing

- [ ] Passwords are hashed (not stored in plain text)
- [ ] JWT tokens are required for protected routes
- [ ] Users cannot access other users' tasks
- [ ] Only admins can delete tasks
- [ ] CORS is configured correctly
- [ ] Input validation works on all endpoints

## 📋 Postman Testing

1. **Import Collection:**
   - Import `postman_collection.json` into Postman
   - Set environment variable `base_url` to `http://localhost:4000`

2. **Test Flow:**
   - Register a user
   - Login and copy JWT token
   - Set token in Authorization header
   - Test all task endpoints

3. **Test Admin Access:**
   - Register as ADMIN
   - Login and get token
   - Test DELETE endpoint (should work)
   - Register as USER
   - Login and get token
   - Test DELETE endpoint (should return 403)

## 🐛 Common Issues

### Backend Issues

**Database Connection Error:**
- Check DATABASE_URL in `.env`
- Verify Railway database is running
- Check network connectivity

**JWT Token Invalid:**
- Verify JWT_SECRET is set correctly
- Check token expiration (default: 7 days)
- Ensure token is included in Authorization header

### Frontend Issues

**Cannot Connect to Backend:**
- Verify backend is running on port 4000
- Check VITE_API_BASE_URL in `.env`
- Check browser console for CORS errors

**JWT Token Not Working:**
- Clear localStorage and login again
- Check token format in Network tab
- Verify token is included in Authorization header

## ✅ Production Readiness Checklist

- [ ] All environment variables are set
- [ ] Database migrations are applied
- [ ] JWT_SECRET is strong and secure
- [ ] CORS is configured for production domain
- [ ] Error handling is comprehensive
- [ ] Input validation is working
- [ ] Security best practices are followed
- [ ] Frontend builds without errors
- [ ] All tests pass
- [ ] Documentation is complete

