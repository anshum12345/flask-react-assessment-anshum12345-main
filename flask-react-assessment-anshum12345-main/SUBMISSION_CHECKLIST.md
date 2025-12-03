# Pre-Submission Checklist

Use this checklist to ensure everything is ready before submitting.

## Code Verification ✅

### Task #1: Backend Comment APIs

- [ ] All comment module files exist and are correct
  - [ ] `src/apps/backend/modules/comment/types.py`
  - [ ] `src/apps/backend/modules/comment/errors.py`
  - [ ] `src/apps/backend/modules/comment/comment_service.py`
  - [ ] `src/apps/backend/modules/comment/internal/comment_reader.py`
  - [ ] `src/apps/backend/modules/comment/internal/comment_writer.py`
  - [ ] `src/apps/backend/modules/comment/internal/comment_util.py`
  - [ ] `src/apps/backend/modules/comment/internal/store/comment_model.py`
  - [ ] `src/apps/backend/modules/comment/internal/store/comment_repository.py`
  - [ ] `src/apps/backend/modules/comment/rest_api/comment_view.py`
  - [ ] `src/apps/backend/modules/comment/rest_api/comment_router.py`
  - [ ] `src/apps/backend/modules/comment/rest_api/comment_rest_api_server.py`

- [ ] Routes registered in `src/apps/backend/server.py`

- [ ] Test files exist
  - [ ] `tests/modules/comment/base_test_comment.py`
  - [ ] `tests/modules/comment/test_comment_api.py`

- [ ] Tests pass
  ```bash
  pytest tests/modules/comment/test_comment_api.py -v
  ```

- [ ] No linting errors
  ```bash
  # Check your linting setup
  ```

- [ ] API endpoints work (test with Postman/curl)
  - [ ] POST /api/accounts/<id>/tasks/<id>/comments
  - [ ] GET /api/accounts/<id>/tasks/<id>/comments
  - [ ] GET /api/accounts/<id>/tasks/<id>/comments/<id>
  - [ ] PATCH /api/accounts/<id>/tasks/<id>/comments/<id>
  - [ ] DELETE /api/accounts/<id>/tasks/<id>/comments/<id>

### Task #2: Frontend Task Interface

- [ ] All frontend files exist
  - [ ] `src/apps/frontend/pages/tasks/index.tsx`
  - [ ] `src/apps/frontend/pages/tasks/task-form.tsx`
  - [ ] `src/apps/frontend/pages/tasks/task-card.tsx`
  - [ ] `src/apps/frontend/services/task.service.ts`
  - [ ] `src/apps/frontend/types/task.ts`

- [ ] Configuration updated
  - [ ] `src/apps/frontend/pages/index.ts` exports Tasks
  - [ ] `src/apps/frontend/routes/protected.tsx` has route
  - [ ] `src/apps/frontend/services/index.ts` exports TaskService
  - [ ] `src/apps/frontend/types/index.ts` exports Task

- [ ] Frontend builds without errors
  ```bash
  npm run build
  # or
  npm run dev
  ```

- [ ] UI works correctly
  - [ ] Can navigate to /tasks
  - [ ] Can create a task
  - [ ] Can edit a task
  - [ ] Can delete a task
  - [ ] Pagination works
  - [ ] Form validation works
  - [ ] Error messages display correctly

- [ ] No TypeScript errors
- [ ] No linting errors

---

## PR Preparation ✅

### Task #1 PR

- [ ] Feature branch created: `feature/task-1-comment-apis`
- [ ] All Task #1 files committed
- [ ] PR description written (use template from PR_SUBMISSION_GUIDE.md)
- [ ] PR title: `feat: Add CRUD APIs for task comments`
- [ ] Screenshots/test results attached (optional but helpful)

### Task #2 PR

- [ ] Feature branch created: `feature/task-2-frontend-task-crud`
- [ ] All Task #2 files committed
- [ ] PR description written (use template from PR_SUBMISSION_GUIDE.md)
- [ ] PR title: `feat: Add frontend interface for task CRUD operations (Bonus)`
- [ ] Screenshots/GIFs attached showing the UI

---

## Video Preparation ✅

- [ ] Video script reviewed (VIDEO_SCRIPT.md)
- [ ] Screen recording software ready (OBS, Loom, Zoom)
- [ ] Good microphone/audio setup
- [ ] Clean workspace (no sensitive info visible)
- [ ] Code is ready to demo (tests pass, app runs)

### Video Content Checklist

- [ ] **Introduction** (30 sec)
  - [ ] Introduce yourself
  - [ ] Mention both tasks

- [ ] **Task #1 Walkthrough** (3-4 min)
  - [ ] Show approach
  - [ ] Explain key decisions
  - [ ] Show code structure
  - [ ] Run tests
  - [ ] Explain trade-offs

- [ ] **Task #2 Walkthrough** (3-4 min)
  - [ ] Show approach
  - [ ] Explain key decisions
  - [ ] Show code structure
  - [ ] Live demo of UI
  - [ ] Explain trade-offs

- [ ] **Summary** (30 sec)
  - [ ] Recap what was done
  - [ ] Thank reviewer

- [ ] Video length: 5-10 minutes total
- [ ] Video quality: Clear audio, readable code

---

## Final Checks ✅

- [ ] All code follows existing patterns
- [ ] No hardcoded values or secrets
- [ ] Comments are clear and helpful (if added)
- [ ] Variable/function names are descriptive
- [ ] Error messages are user-friendly
- [ ] Code is properly formatted

---

## Submission Package ✅

1. **PR Links**
   - [ ] Task #1 PR link ready
   - [ ] Task #2 PR link ready

2. **Video**
   - [ ] Video recorded
   - [ ] Video edited (remove mistakes/pauses)
   - [ ] Video uploaded (YouTube, Loom, etc.)
   - [ ] Video link ready

3. **Documentation** (Optional but helpful)
   - [ ] README updates if needed
   - [ ] API documentation if needed

---

## Quick Test Commands

### Backend Tests
```bash
# Test comment APIs
pytest tests/modules/comment/test_comment_api.py -v

# Test all tests
pytest tests/ -v
```

### Backend Server
```bash
# Start backend
python src/apps/backend/server.py
# or
flask run
```

### Frontend
```bash
# Install dependencies (if needed)
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

### Manual API Tests
```bash
# Get auth token first
curl -X POST http://localhost:8080/api/access-tokens \
  -H "Content-Type: application/json" \
  -d '{"username":"test@example.com","password":"password"}'

# Create comment (replace <token>, <account_id>, <task_id>)
curl -X POST http://localhost:8080/api/accounts/<account_id>/tasks/<task_id>/comments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"content":"Test comment"}'
```

---

## Common Issues to Check

### Backend
- [ ] MongoDB is running
- [ ] Environment variables are set
- [ ] Database connection works
- [ ] Routes are properly registered

### Frontend
- [ ] Backend server is running
- [ ] CORS is configured correctly
- [ ] Authentication works
- [ ] API calls use correct URLs

---

## Final Reminders

1. **Separate PRs**: Make sure Task #1 and Task #2 are in separate PRs
2. **Branch Strategy**: Create feature branches from main/master
3. **Video Length**: Keep it concise (5-10 minutes)
4. **Professional**: Clean code, clear explanations
5. **Test Everything**: Don't just assume it works - test it!

---

Good luck with your submission! 🚀

If you find any issues while going through this checklist, fix them before submitting.

