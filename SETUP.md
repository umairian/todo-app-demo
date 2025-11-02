# Todo App - Setup Guide

## 🎉 Complete Setup Instructions

Your boilerplate has been successfully converted into a full-featured Todo App!

## What's Been Built

### Backend (Express.js + PostgreSQL)
- ✅ Todo model with status, priority, and due dates
- ✅ Complete CRUD API endpoints
- ✅ Advanced filtering, search, and pagination
- ✅ Statistics endpoint
- ✅ Input validation with Joi
- ✅ Error handling middleware

### Frontend (Next.js + Mantine)
- ✅ Beautiful, responsive dashboard
- ✅ Create/Edit/Delete todos with modal forms
- ✅ Advanced filtering and search
- ✅ Statistics dashboard
- ✅ Priority and status management
- ✅ Due date tracking
- ✅ Toast notifications
- ✅ Optimistic updates

## 🚀 Getting Started

### Step 1: Install Backend Dependencies

The backend dependencies should already be installed. If not:

```bash
cd todo-demo-backend
npm install
```

### Step 2: Setup Database

1. **Create PostgreSQL database:**
```bash
createdb todo_app
```

2. **Create `.env` file in `todo-demo-backend/`:**
```env
PORT=3001
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_app
DB_USERNAME=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
```

3. **Run migrations:**
```bash
cd todo-demo-backend
npm run migrate
```

### Step 3: Install Frontend Dependencies

```bash
cd todo-demo-frontend
npm install
```

### Step 4: Configure Frontend

Create `.env.local` file in `todo-demo-frontend/`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Step 5: Start the Applications

**Terminal 1 - Backend:**
```bash
cd todo-demo-backend
npm run dev
```
Backend runs on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd todo-demo-frontend
npm run dev
```
Frontend runs on http://localhost:3000

## 📁 New Files Created

### Backend Files
```
todo-demo-backend/
├── src/
│   ├── models/todo.model.js           # Todo database model
│   ├── services/todo.service.js       # Business logic
│   ├── controllers/todo.controller.js # Request handlers
│   ├── routes/todo.route.js           # API routes
│   ├── schemas/todo.schema.js         # Validation schemas
│   └── database/migrations/
│       └── 20251102141153-create-todos-table.js
```

### Frontend Files
```
todo-demo-frontend/
├── src/
│   ├── app/page.js                    # Main dashboard
│   ├── components/
│   │   ├── TodoCard.js                # Individual todo card
│   │   ├── TodoForm.js                # Create/Edit form modal
│   │   ├── TodoFilters.js             # Filter controls
│   │   └── TodoStats.js               # Statistics display
│   ├── hooks/useTodos.js              # React Query hooks
│   ├── services/todoService.js        # API service
│   └── schemas/todoSchema.js          # Form validation
```

## 🎨 Features Overview

### Creating a Todo
1. Click "Create Todo" button
2. Fill in:
   - Title (required)
   - Description (optional)
   - Status (pending/in_progress/completed)
   - Priority (low/medium/high)
   - Due Date (optional)
3. Click "Create Todo"

### Managing Todos
- **Quick Status Change**: Use the dropdown menu on each card
- **Edit**: Click menu → Edit
- **Delete**: Click menu → Delete (with confirmation)

### Filtering & Searching
- Filter by status (All, Pending, In Progress, Completed)
- Filter by priority (All, Low, Medium, High)
- Search by title or description
- Sort by created date, due date, priority, or title
- Clear all filters with one click

### Statistics Dashboard
View at-a-glance metrics:
- Total todos
- Pending count
- In Progress count
- Completed count
- High priority count (incomplete)
- Overdue count

## 🔧 API Endpoints

All endpoints are prefixed with `/api/todos`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos (with filters) |
| GET | `/api/todos/stats` | Get statistics |
| GET | `/api/todos/:id` | Get single todo |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |

### Query Parameters for GET /api/todos
```
?status=pending              # Filter by status
&priority=high               # Filter by priority
&search=project              # Search in title/description
&sortBy=due_date            # Sort by field
&order=ASC                  # Sort order
&page=1                     # Page number
&limit=12                   # Items per page
```

## 🎯 Example API Calls

### Create a Todo
```bash
curl -X POST http://localhost:3001/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "description": "Finish the todo app",
    "status": "in_progress",
    "priority": "high",
    "due_date": "2024-12-31T23:59:59.000Z"
  }'
```

### Get All Todos with Filters
```bash
curl "http://localhost:3001/api/todos?status=pending&priority=high&sortBy=due_date"
```

### Update Todo Status
```bash
curl -X PUT http://localhost:3001/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

## 🎨 UI Components

### Color Coding
- **Priority Badges**:
  - Low → Blue
  - Medium → Yellow
  - High → Red

- **Status Badges**:
  - Pending → Gray
  - In Progress → Blue
  - Completed → Green

- **Overdue Badge**: Red (shown for incomplete todos past due date)

## 📱 Responsive Design
- **Desktop (>1024px)**: 3-column grid
- **Tablet (768-1024px)**: 2-column grid
- **Mobile (<768px)**: 1-column grid

## 🐛 Troubleshooting

### Backend Issues

**Port 5000 already in use (macOS):**
```bash
# On macOS, port 5000 is often used by AirPlay Receiver/Control Center
# The backend now uses port 3001 by default
# If you need to change it, update PORT in .env file
# Then update NEXT_PUBLIC_API_URL in frontend .env.local
```

**Database connection failed:**
```bash
# Check PostgreSQL is running
psql -U postgres -l

# Verify credentials in .env file
# Make sure database 'todo_app' exists
```

**Migration errors:**
```bash
# Check if users table exists (from old boilerplate)
# If migration fails, you may need to run:
npm run migrate:undo
npm run migrate
```

**Port already in use:**
```bash
# Change PORT in .env file
# Update NEXT_PUBLIC_API_URL in frontend .env.local
```

### Frontend Issues

**Module not found:**
```bash
cd todo-demo-frontend
rm -rf node_modules package-lock.json
npm install
```

**API calls failing:**
- Check backend is running on port 5000
- Verify NEXT_PUBLIC_API_URL in .env.local
- Check browser console for CORS errors

**Styling issues:**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

## 📦 New Dependencies Added

### Frontend
- `@mantine/dates` - Date picker component
- `@mantine/hooks` - Useful React hooks
- `@mantine/modals` - Modal dialogs
- `@mantine/notifications` - Toast notifications
- `date-fns` - Date formatting

## 🚀 Next Steps

1. **Run the applications** following Step 5 above
2. **Create your first todo** to test everything works
3. **Explore the features** - filtering, sorting, statistics
4. **Customize** - Update colors, add fields, modify UI

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Mantine UI Documentation](https://mantine.dev/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [Express.js Documentation](https://expressjs.com/)
- [Sequelize Documentation](https://sequelize.org/)

## 🎯 Future Enhancements Ideas

- Add user authentication
- Implement categories/tags
- Add file attachments
- Create recurring tasks
- Add subtasks
- Implement drag-and-drop
- Add dark mode
- Create calendar view
- Add email reminders
- Implement task sharing

## 💡 Tips

1. **Development**: Use `npm run dev` for both apps (hot reload enabled)
2. **Database**: Use PostgreSQL GUI tools like pgAdmin or TablePlus
3. **API Testing**: Use Postman or Thunder Client VS Code extension
4. **Debugging**: Check browser console and terminal logs

## ✅ Verification Checklist

- [ ] Backend server starts without errors
- [ ] Frontend builds and runs successfully
- [ ] Can create a new todo
- [ ] Can edit existing todos
- [ ] Can delete todos
- [ ] Can filter and search todos
- [ ] Statistics display correctly
- [ ] Notifications appear for actions

---

**Congratulations!** 🎉 Your todo app is ready to use!

For any issues, check the troubleshooting section or refer to the individual README files in backend and frontend folders.

