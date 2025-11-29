# Simple Todo Laravel Vue Application

A full-stack todo application with authentication, built with Laravel API backend and Vue 3 frontend using Sanctum, and Tailwind CSS.

## Features

### Core Features
- ✅ **Full CRUD Operations**: Create, read, update, and delete todos
- ✅ **Authentication**: User registration and login with Laravel Sanctum
- ✅ **User-Specific Todos**: Each user can only see and manage their own todos
- ✅ **Responsive UI**: Built with Tailwind CSS for modern, mobile-friendly design

### Extended Features
- 📅 **Due Dates**: Set and filter todos by due dates
- 🏷️ **Categories/Tags**: Organize todos with categories and color coding
- 🔍 **Search & Filter**: Filter todos by title, status, or category
- 📊 **Sorting**: Sort todos by latest or due date
- ✔️ **Toggle Status**: Mark todos as complete/incomplete

## Tech Stack

### Backend
- **Laravel 11**: PHP web framework
- **Laravel Sanctum**: API token authentication for SPAs
- **MySQL/SQLite**: Database
- **RESTful API**: Clean API endpoints with proper HTTP status codes

### Frontend
- **Vue 3**: Progressive JavaScript framework
- **Vite**: Modern build tool
- **Vue Router**: Client-side routing
- **Pinia**: State management
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API calls

## Project Structure

```
├── app/
│   ├── Models/
│   │   ├── User.php
│   │   ├── Todo.php
│   │   └── Category.php
│   ├── Http/
│   │   └── Controllers/
│   │       └── Api/
│   │           ├── AuthController.php
│   │           ├── TodoController.php
│   │           └── CategoryController.php
│   └── Policies/
│       └── TodoPolicy.php
├── database/
│   └── migrations/
│       ├── create_users_table
│       ├── create_categories_table
│       └── create_todos_table
├── resources/
│   ├── js/
│   │   ├── app.js
│   │   ├── App.vue
│   │   ├── bootstrap.js
│   │   ├── router/
│   │   │   └── index.js
│   │   ├── stores/
│   │   │   ├── auth.js (Pinia store)
│   │   │   └── todos.js (Pinia store)
│   │   ├── Pages/
│   │   │   ├── Login.vue
│   │   │   ├── Register.vue
│   │   │   └── Todos.vue
│   │   └── Components/
│   │       ├── Layout.vue
│   │       ├── TodoForm.vue
│   │       ├── TodoList.vue
│   │       └── FilterBar.vue
│   ├── css/
│   │   └── app.css
│   └── views/
│       └── app.blade.php
├── routes/
│   ├── api.php
│   └── web.php
└── tailwind.config.js
```

## Installation

### Prerequisites
- PHP 8.1+
- Node.js 18+
- npm or yarn
- MySQL or SQLite

### Setup

1. **Install PHP dependencies**
   ```bash
   composer install
   ```

2. **Install Node dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Generate application key**
   ```bash
   php artisan key:generate
   ```

5. **Run database migrations**
   ```bash
   php artisan migrate
   ```

6. **Build frontend assets**
   ```bash
   npm run build
   ```

## Development

### Running the development server

**Option 1: Using PHP artisan**
```bash
php artisan serve
```
The application will be available at `http://localhost:8000`

**Option 2: Using npm dev server (with hot module replacement)**
```bash
npm run dev
```
Then in another terminal:
```bash
php artisan serve
```

The frontend will hot-reload on file changes.

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `POST /api/logout` - User logout
- `GET /api/user` - Get current user

### Todos
- `GET /api/todos` - List all user todos (with filters)
- `POST /api/todos` - Create a new todo
- `GET /api/todos/{id}` - Get a specific todo
- `PATCH /api/todos/{id}` - Update a todo
- `PATCH /api/todos/{id}/toggle` - Toggle todo completion status
- `DELETE /api/todos/{id}` - Delete a todo

### Categories
- `GET /api/categories` - List all user categories
- `POST /api/categories` - Create a new category
- `GET /api/categories/{id}` - Get a specific category
- `PATCH /api/categories/{id}` - Update a category
- `DELETE /api/categories/{id}` - Delete a category

## Query Parameters for Todos

### Filtering
- `?search=text` - Search todos by title
- `?status=completed` or `?status=pending` - Filter by status
- `?category_id=1` - Filter by category

### Sorting
- `?sort=latest` - Sort by creation date (default)
- `?sort=due_date` - Sort by due date

## Usage

1. **Register**: Create a new account at `/register`
2. **Login**: Sign in with your credentials at `/login`
3. **Create Todos**: Click "Add Todo" button to create new tasks
4. **Manage Todos**: 
   - Check boxes to mark as complete
   - Click "Edit" to modify
   - Click "Delete" to remove
5. **Organize**: 
   - Assign categories to todos
   - Set due dates
   - Use filters to find specific todos
6. **Search**: Use the search bar to find todos by title

## Security Features

- **Sanctum Authentication**: Token-based API authentication
- **Authorization Policies**: Users can only access their own todos
- **CSRF Protection**: Built-in Laravel CSRF protection
- **Password Hashing**: Secure password hashing with bcrypt
- **Input Validation**: Comprehensive server-side validation

## Performance Optimizations

- **Lazy Loading**: Components load on demand
- **Pagination**: Todos loaded with pagination (10 per page)
- **Caching**: Database relationships eager loaded
- **Minification**: Production assets minified via Vite

## Database Schema

### Users Table
- id (primary key)
- name
- email (unique)
- password (hashed)
- email_verified_at (nullable)
- remember_token (nullable)
- timestamps

### Todos Table
- id (primary key)
- user_id (foreign key)
- title
- description (nullable)
- completed (boolean, default: false)
- due_date (datetime, nullable)
- category_id (foreign key, nullable)
- timestamps

### Categories Table
- id (primary key)
- user_id (foreign key)
- name
- color (hex color, default: #3B82F6)
- timestamps

### Personal Access Tokens Table
- id (primary key)
- tokenable_id
- tokenable_type
- name
- token (unique)
- abilities
- last_used_at
- expires_at
- created_at
- updated_at

## Troubleshooting

### Frontend not updating
- Clear browser cache or use incognito mode
- Run `npm run dev` for hot module replacement
- Check browser console for errors

### API errors
- Ensure migrations are run: `php artisan migrate`
- Check `.env` file configuration
- Verify token is in localStorage after login

### Build issues
- Delete `node_modules` and reinstall: `npm install`
- Clear PHP cache: `php artisan cache:clear`
- Rebuild assets: `npm run build`

## License

MIT License - feel free to use this project for personal or commercial purposes.
