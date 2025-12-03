# Install and Run Guide

This guide will help you install all dependencies and run both frontend and backend.

## Step 1: Install Frontend Dependencies (npm)

From the project root directory, run:

```bash
npm install
```

This installs all JavaScript/TypeScript dependencies listed in `package.json`.

## Step 2: Install Backend Dependencies (pipenv)

Install Python dependencies using pipenv:

```bash
pipenv install --dev
```

This installs all Python packages listed in `Pipfile`.

## Step 3: Start Both Services

### Option A: Start Everything Together (Easiest)

```bash
npm run serve
```

This command starts:
- Frontend dev server (http://localhost:3000)
- Backend server (http://localhost:8080)
- Temporal server (optional)

### Option B: Start Separately

**Terminal 1 - Backend:**
```bash
npm run serve:backend
```

**Terminal 2 - Frontend:**
```bash
npm run serve:frontend
```

## Verification

1. **Frontend**: Open http://localhost:3000 in your browser
2. **Backend**: Test http://localhost:8080/api/health

## Default Login Credentials

- **Username:** `dev@example.com`
- **Password:** `devpassword`

## Quick Commands Reference

```bash
# Install dependencies
npm install                    # Frontend dependencies
pipenv install --dev          # Backend dependencies

# Run services
npm run serve                 # Start everything
npm run serve:backend         # Backend only
npm run serve:frontend        # Frontend only

# Stop services
# Press Ctrl+C in the terminal
```

## Troubleshooting

### MongoDB Not Running
Make sure MongoDB is running on your system:
- Windows: Check Services for MongoDB
- Mac/Linux: `brew services start mongodb-community`

### Port Already in Use
If ports 3000 or 8080 are already in use, stop the existing processes.

### Python/pipenv Not Found
Install pipenv:
```bash
pip install pipenv
```

