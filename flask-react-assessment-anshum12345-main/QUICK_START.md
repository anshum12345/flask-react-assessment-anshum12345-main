# Quick Start Guide 🚀

## Fastest Way to Start Everything

```bash
# 1. Install dependencies (first time only)
npm install
pipenv install --dev

# 2. Make sure MongoDB is running
# (Usually already running as a service)

# 3. Start everything
npm run serve
```

That's it! 🎉

- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:8080

---

## Start Services Separately

### Backend Only
```bash
npm run serve:backend
# or
make run-engine
```

### Frontend Only
```bash
npm run serve:frontend
```

---

## Default Login

**Username:** `dev@example.com`  
**Password:** `devpassword`

---

## Stop Services

Press `Ctrl+C` in the terminal

---

## Troubleshooting

### Port Already in Use?
```bash
# Kill process on port 8080 (backend)
lsof -i :8080 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill process on port 3000 (frontend)
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### MongoDB Not Running?
```bash
# Start MongoDB service
brew services start mongodb-community  # macOS
# or
net start MongoDB  # Windows
```

---

## Test Your Setup

1. Open http://localhost:3000
2. Login with `dev@example.com` / `devpassword`
3. Navigate to `/tasks`
4. Create, edit, delete tasks!

---

For more details, see [STARTUP_GUIDE.md](STARTUP_GUIDE.md)

