# Quick Start Guide

## Running the Application

### 1. First Time Setup

```bash
# Install dependencies
composer install
npm install

# Setup environment
cp .env.example .env
php artisan key:generate

# Setup database
php artisan migrate

# Build assets
npm run build
```

### 2. Development Mode

**Terminal 1 - Start PHP server:**
```bash
php artisan serve
```

**Terminal 2 - Start Vue dev server (optional, for hot reload):**
```bash
npm run dev
```

Then open: `http://localhost:8000`

### 3. Production Build

```bash
npm run build
php artisan serve
```

## First Steps

1. **Create Account**: Visit `/register` and create a new account
2. **Login**: Sign in with your credentials
3. **Add Todo**: Click "Add Todo" button
4. **Manage**: 
   - Check to mark complete
   - Click Edit to modify
   - Click Delete to remove
5. **Organize**: Add categories and set due dates

## Default Credentials for Testing

After running migrations, you can create a user via registration or use the tinker console:

```bash
php artisan tinker
User::create(['name' => 'Test', 'email' => 'test@example.com', 'password' => bcrypt('password')])
```

## API Testing

Use Postman or curl to test the API:

```bash
# Register
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"password","password_confirmation":"password"}'

# Login
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password"}'

# Get todos (use token from login response)
curl -X GET http://localhost:8000/api/todos \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 8000 already in use | `php artisan serve --port=8001` |
| Database not found | `php artisan migrate` |
| Frontend not updating | Clear browser cache, restart npm dev |
| Login not working | Check token in localStorage, verify API running |

## File Structure Overview

```
app/
  ├── Models/         (Database models)
  └── Http/
      └── Controllers/Api/  (API endpoints)

resources/
  ├── js/
  │   ├── Pages/      (Vue pages: Login, Register, Todos)
  │   ├── Components/ (Reusable components)
  │   └── stores/     (Pinia state management)
  └── views/
      └── app.blade.php (Main blade template)

routes/
  ├── api.php         (API routes - protected by Sanctum)
  └── web.php         (Web routes - serve Vue app)

database/
  └── migrations/     (Database schema)
```

## Environment Variables

Key variables in `.env`:

```
APP_URL=http://localhost:8000
DB_CONNECTION=sqlite
SANCTUM_STATEFUL_DOMAINS=localhost:8000,127.0.0.1:8000
```

For MySQL, update `DB_CONNECTION=mysql` and add:
```
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=todo
DB_USERNAME=root
DB_PASSWORD=
```

## Features to Try

- ✅ Create a todo with due date and category
- ✅ Search todos by title
- ✅ Filter by status (completed/pending)
- ✅ Sort by due date
- ✅ Toggle completion status
- ✅ Edit and delete todos
- ✅ Multiple categories
- ✅ User authentication and authorization

Enjoy using the Todo App!
