# Todo App Backend

A RESTful API backend for the Todo application built with Express.js, PostgreSQL, and Sequelize.

## Features

- **CRUD Operations**: Complete Create, Read, Update, and Delete operations for todos
- **Filtering & Search**: Filter by status, priority, and search by title/description
- **Sorting**: Sort todos by created date, due date, priority, or title
- **Pagination**: Efficient pagination for large datasets
- **Statistics**: Get todo statistics (total, pending, in-progress, completed, overdue)
- **Validation**: Comprehensive input validation using Joi
- **Error Handling**: Centralized error handling middleware

## Tech Stack

- **Node.js** & **Express.js** - Server framework
- **PostgreSQL** - Database
- **Sequelize** - ORM
- **Joi** - Validation
- **Bcrypt** - Password hashing (for future auth features)
- **JWT** - Token-based authentication (for future auth features)

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd todo-demo-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:
```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_app
DB_USERNAME=your_postgres_username
DB_PASSWORD=your_postgres_password

# JWT Configuration (for future use)
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
```

4. Create the PostgreSQL database:
```bash
createdb todo_app
```

5. Run migrations:
```bash
npm run migrate
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3001`

## API Endpoints

### Todos

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos with filtering and pagination |
| GET | `/api/todos/stats` | Get todo statistics |
| GET | `/api/todos/:id` | Get a single todo by ID |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

### Query Parameters for GET /api/todos

- `status` - Filter by status (pending, in_progress, completed)
- `priority` - Filter by priority (low, medium, high)
- `search` - Search in title and description
- `sortBy` - Sort by field (created_at, updated_at, due_date, priority, title)
- `order` - Sort order (ASC, DESC)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 50, max: 100)

### Request/Response Examples

#### Create Todo
```bash
POST /api/todos
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation for the todo app",
  "status": "pending",
  "priority": "high",
  "due_date": "2024-12-31T23:59:59.000Z"
}
```

#### Update Todo
```bash
PUT /api/todos/1
Content-Type: application/json

{
  "status": "completed"
}
```

#### Get Todos with Filters
```bash
GET /api/todos?status=pending&priority=high&sortBy=due_date&order=ASC&page=1&limit=10
```

## Database Schema

### Todos Table

| Column | Type | Description |
|--------|------|-------------|
| todo_id | INTEGER | Primary key, auto-increment |
| title | STRING | Todo title (required) |
| description | TEXT | Todo description (optional) |
| status | ENUM | Status: pending, in_progress, completed |
| priority | ENUM | Priority: low, medium, high |
| due_date | DATE | Due date (optional) |
| created_at | DATE | Creation timestamp |
| updated_at | DATE | Last update timestamp |
| deleted_at | DATE | Soft delete timestamp |

## Project Structure

```
todo-demo-backend/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── database/        # Migrations and seeders
│   ├── errors/          # Custom error classes
│   ├── middleware/      # Express middlewares
│   ├── models/          # Sequelize models
│   ├── routes/          # API routes
│   ├── schemas/         # Joi validation schemas
│   ├── services/        # Business logic layer
│   └── utils/           # Utility functions
├── app.js               # Application entry point
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm run migrate` - Run all pending migrations
- `npm run migrate:undo` - Rollback the last migration
- `npm run migrate:undo:all` - Rollback all migrations
- `npm run migrate:create -- --name <migration-name>` - Create a new migration

## Error Handling

The API uses standard HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

Error responses follow this format:
```json
{
  "error": "Error message",
  "details": "Additional error details"
}
```

## Future Enhancements

- User authentication and authorization
- Task categories/tags
- File attachments
- Recurring tasks
- Task sharing and collaboration
- Email notifications
- Activity logs

## License

MIT
