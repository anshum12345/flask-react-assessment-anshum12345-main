# How to Start Frontend and Backend

This guide will help you start both the frontend and backend services.

## Prerequisites

Before starting, make sure you have:

1. **Python 3.11+** installed
2. **Node.js 22.13.1** installed
3. **MongoDB 8.x** installed and running
4. **Pipenv** for Python dependency management

---

## Quick Start (Recommended - All Services Together)

The easiest way to start everything is using the npm script:

```bash
# Install dependencies first (if not already done)
npm install
pipenv install --dev

# Start everything (frontend + backend + Temporal)
npm run serve

# Or skip Temporal if you don't need it:
npm run serve -- --no-temporal
```

This will start:
- **Frontend** at: http://localhost:3000
- **Backend** at: http://localhost:8080
- **MongoDB**: mongodb://localhost:27017

---

## Option 1: Start Everything Together (Easiest)

### Step 1: Install Dependencies

```bash
# Install JavaScript/TypeScript dependencies
npm install

# Install Python dependencies
pipenv install --dev
```

### Step 2: Start MongoDB

Make sure MongoDB is running:

```bash
# On macOS/Linux:
mongod

# On Windows:
# Start MongoDB service or run:
net start MongoDB

# Or if using MongoDB as a service:
# It should already be running
```

### Step 3: Start All Services

```bash
# Start frontend + backend + Temporal together
npm run serve

# Or without Temporal (simpler):
npm run serve -- --no-temporal
```

This runs:
- Frontend dev server (webpack)
- Backend server (gunicorn)
- Temporal server (optional)

**Frontend:** http://localhost:3000  
**Backend API:** http://localhost:8080

---

## Option 2: Start Services Separately

If you prefer to run services in separate terminal windows:

### Terminal 1: Backend Server

```bash
# Navigate to backend directory
cd src/apps/backend

# Start backend server
pipenv run gunicorn -c gunicorn_config.py --reload server:app
```

Or use the Makefile command:
```bash
make run-engine
```

**Backend will run at:** http://localhost:8080

### Terminal 2: Frontend Server

```bash
# From project root
npm run serve:frontend
```

Or:
```bash
webpack serve --output-path dist/public --config src/apps/frontend/webpack.dev.js --hot --progress
```

**Frontend will run at:** http://localhost:3000

### Terminal 3: Temporal Server (Optional)

```bash
npm run serve:temporal-server
```

Or:
```bash
temporal server start-dev
```

---

## Option 3: Using Docker (Alternative)

If you prefer Docker:

```bash
# Build and start everything with Docker Compose
docker compose -f docker-compose.dev.yml up --build
```

This will start:
- Frontend
- Backend
- MongoDB
- Temporal
- All in hot-reload mode

Once containers are healthy, visit: **http://localhost:3000**

---

## Windows-Specific Notes

### If gunicorn doesn't work on Windows:

Use waitress instead:

```bash
# From project root
cd src/apps/backend
pipenv run waitress-serve --listen 127.0.0.1:8080 server:app
```

Or use the Makefile command:
```bash
make run-engine-winx86
```

---

## Verification

### Check Backend is Running

```bash
# Test backend health (should return JSON)
curl http://localhost:8080/api/health

# Or open in browser:
http://localhost:8080
```

### Check Frontend is Running

Open your browser and go to:
```
http://localhost:3000
```

You should see the login page or dashboard.

### Check MongoDB is Running

```bash
# Test MongoDB connection
mongo mongodb://localhost:27017/frm-boilerplate-dev

# Or using mongosh (newer MongoDB versions)
mongosh mongodb://localhost:27017/frm-boilerplate-dev
```

---

## Common Issues & Solutions

### Issue 1: Port Already in Use

If you get "port already in use" errors:

```bash
# Find process using port 8080 (backend)
# On macOS/Linux:
lsof -i :8080
kill -9 <PID>

# On Windows:
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Find process using port 3000 (frontend)
# On macOS/Linux:
lsof -i :3000
kill -9 <PID>

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue 2: MongoDB Connection Error

Make sure MongoDB is running:

```bash
# Check if MongoDB is running
# On macOS/Linux:
ps aux | grep mongod

# On Windows:
# Check Services for MongoDB service

# Start MongoDB if not running
# On macOS (Homebrew):
brew services start mongodb-community

# On Windows:
net start MongoDB
```

### Issue 3: Python Dependencies Not Found

```bash
# Make sure you're in a pipenv shell
pipenv shell

# Or install dependencies
pipenv install --dev
```

### Issue 4: Node Modules Not Found

```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## Environment Variables

The app uses environment variables for configuration. Create a `.env` file in the project root if needed:

```bash
# .env file (example)
APP_ENV=development
MONGODB_URI=mongodb://localhost:27017/frm-boilerplate-dev
```

Configuration files are in the `config/` directory:
- `config/development.yml` - Development settings
- `config/default.yml` - Default settings

---

## Default Test Account

For development, a test account is automatically created:

**Username:** `dev@example.com`  
**Password:** `devpassword`

Or check `config/development.yml` for test user credentials.

---

## Development URLs

Once everything is running:

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080
- **Backend Health:** http://localhost:8080/api/health
- **MongoDB:** mongodb://localhost:27017/frm-boilerplate-dev

---

## Hot Reload

Both frontend and backend support hot reload:
- **Frontend:** Automatically reloads on file changes
- **Backend:** Restarts on file changes (via gunicorn --reload)

No need to manually restart servers while developing!

---

## Stopping Services

### If using `npm run serve`:

Press `Ctrl+C` in the terminal where it's running.

### If running separately:

Press `Ctrl+C` in each terminal window.

### If using Docker:

```bash
docker compose -f docker-compose.dev.yml down
```

---

## Quick Reference Commands

```bash
# Install all dependencies
npm install
pipenv install --dev

# Start everything (recommended)
npm run serve

# Start only backend
npm run serve:backend
# or
make run-engine

# Start only frontend
npm run serve:frontend

# Start only Temporal
npm run serve:temporal

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run fmt

# Build for production
npm run build
```

---

## Next Steps

1. **Start the services** using one of the methods above
2. **Open http://localhost:3000** in your browser
3. **Log in** with the test account: `dev@example.com` / `devpassword`
4. **Navigate to `/tasks`** to see the task management interface

---

## Need Help?

- Check the [Getting Started Guide](docs/getting-started.md)
- Review the [Backend Architecture](docs/backend-architecture.md)
- Check logs in the terminal for error messages

Happy coding! 🚀

