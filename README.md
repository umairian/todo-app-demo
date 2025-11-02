# Todo App Demo

A full-stack todo application with a beautiful modern UI and robust backend API.

## Features

✨ **Modern UI** - Built with Next.js and Mantine UI
🚀 **Fast & Responsive** - Optimized performance with React Query
📊 **Statistics Dashboard** - Track your productivity
🔍 **Advanced Filtering** - Search, filter, and sort your todos
📅 **Due Date Tracking** - Never miss a deadline
🎨 **Priority Levels** - Organize tasks by importance
✅ **Status Management** - Track progress from pending to completed
📱 **Responsive Design** - Works on all devices

## Tech Stack

### Frontend
- Next.js 15
- React 19
- Mantine UI v7
- TanStack Query (React Query)
- Zustand
- Yup validation
- Axios

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- Joi validation
- JWT (for future auth)

## Quick Start

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v12+)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd todo-app-demo
```

### 2. Setup Backend

```bash
cd todo-demo-backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your database credentials

# Create database
createdb todo_app

# Run migrations
npm run migrate

# Start the server
npm run dev
```

Backend will run on `http://localhost:3001`

### 3. Setup Frontend

```bash
cd todo-demo-frontend

# Install dependencies
npm install

# Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:3001/api" > .env.local

# Start the development server
npm run dev
```

Frontend will run on `http://localhost:3000`

## Project Structure

```
todo-app-demo/
├── todo-demo-backend/       # Express.js backend
│   ├── src/
│   │   ├── config/         # Configuration
│   │   ├── controllers/    # Route controllers
│   │   ├── database/       # Migrations & seeders
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── schemas/        # Validation schemas
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utilities
│   ├── app.js
│   └── package.json
│
└── todo-demo-frontend/      # Next.js frontend
    ├── src/
    │   ├── app/            # Next.js pages
    │   ├── components/     # React components
    │   ├── hooks/          # Custom hooks
    │   ├── services/       # API services
    │   ├── schemas/        # Validation schemas
    │   ├── providers/      # Context providers
    │   └── layouts/        # Layout components
    └── package.json
```

## API Endpoints

### Todos
- `GET /api/todos` - Get all todos (with filters, search, pagination)
- `GET /api/todos/stats` - Get todo statistics
- `GET /api/todos/:id` - Get a single todo
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Environment Variables

### Backend (.env)
```env
PORT=3001
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_app
DB_USERNAME=your_username
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Development

### Backend Development
```bash
cd todo-demo-backend
npm run dev  # Runs with nodemon for auto-reload
```

### Frontend Development
```bash
cd todo-demo-frontend
npm run dev  # Runs Next.js dev server with hot reload
```

## Production Deployment

### Backend
```bash
cd todo-demo-backend
npm install --production
npm start
```

### Frontend
```bash
cd todo-demo-frontend
npm run build
npm start
```

## Database Migrations

### Create a new migration
```bash
cd todo-demo-backend
npm run migrate:create -- --name migration-name
```

### Run migrations
```bash
npm run migrate
```

### Rollback last migration
```bash
npm run migrate:undo
```

## Features Walkthrough

### Creating a Todo
1. Click "Create Todo" button
2. Fill in title, description, priority, status, and due date
3. Save to create

### Managing Todos
- **Edit**: Click menu → Edit
- **Delete**: Click menu → Delete (with confirmation)
- **Change Status**: Quick actions in menu
- **Filter**: Use filter bar to find specific todos
- **Search**: Search by title or description
- **Sort**: Sort by date, priority, or title

### Statistics
View real-time statistics:
- Total todos
- Status breakdown (pending, in-progress, completed)
- High priority count
- Overdue count

## Customization

### Adding New Todo Fields
1. Update database migration
2. Update Todo model (backend)
3. Update todo schema validation (backend)
4. Update TodoForm component (frontend)
5. Update TodoCard display (frontend)

### Styling
- Modify Mantine theme in `MantineProvider.js`
- Update global styles in `global.css`
- Customize component styles inline or with CSS modules

## Testing

```bash
# Backend tests (to be implemented)
cd todo-demo-backend
npm test

# Frontend tests (to be implemented)
cd todo-demo-frontend
npm test
```

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in .env
- Ensure database exists

### Port Already in Use
- Change PORT in backend .env
- Update NEXT_PUBLIC_API_URL in frontend .env.local

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Todo categories and tags
- [ ] Recurring tasks
- [ ] File attachments
- [ ] Task sharing and collaboration
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Dark mode
- [ ] Offline support
- [ ] Calendar view
- [ ] Export/Import functionality

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js and Express.js

