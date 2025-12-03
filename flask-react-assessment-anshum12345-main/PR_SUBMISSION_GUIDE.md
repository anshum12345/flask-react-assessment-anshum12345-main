# PR Submission Guide

This document provides guidance for submitting your assessment tasks.

## Overview

You have two separate tasks to submit:

### Task #1: Backend Comment APIs (CRUD)
- **PR Title**: `feat: Add CRUD APIs for task comments`
- **Files Changed**: Backend comment module + tests

### Task #2: Frontend Task Management Interface (Bonus)
- **PR Title**: `feat: Add frontend interface for task CRUD operations`
- **Files Changed**: Frontend task components + service

---

## Task #1 PR Details

### PR Title
```
feat: Add CRUD APIs for task comments
```

### PR Description Template

```markdown
## Summary
Implements complete CRUD (Create, Read, Update, Delete) APIs for comments on tasks, following the existing module architecture pattern.

## Changes
- Created new `comment` module following the same pattern as `task` module
- Implemented all CRUD operations for comments
- Added comprehensive automated tests
- Comments are scoped to tasks and accounts (proper isolation)

## API Endpoints

### Create Comment
- `POST /api/accounts/<account_id>/tasks/<task_id>/comments`
- Body: `{ "content": "string" }`
- Returns: Comment object (201)

### List Comments (Paginated)
- `GET /api/accounts/<account_id>/tasks/<task_id>/comments?page=1&size=10`
- Returns: Paginated list of comments (200)

### Get Single Comment
- `GET /api/accounts/<account_id>/tasks/<task_id>/comments/<comment_id>`
- Returns: Comment object (200)

### Update Comment
- `PATCH /api/accounts/<account_id>/tasks/<task_id>/comments/<comment_id>`
- Body: `{ "content": "string" }`
- Returns: Updated comment object (200)

### Delete Comment
- `DELETE /api/accounts/<account_id>/tasks/<task_id>/comments/<comment_id>`
- Returns: No content (204)

## Architecture Decisions

1. **Module Structure**: Followed the exact same pattern as the `task` module:
   - Service layer (`comment_service.py`)
   - Internal layer with Reader/Writer pattern
   - Repository pattern with MongoDB
   - REST API layer with MethodView

2. **Data Model**: 
   - Comments belong to tasks
   - Tasks belong to accounts
   - Soft delete pattern (active flag) for data retention

3. **Validation**:
   - MongoDB schema validation
   - Business logic validation (task must exist before creating comment)
   - Request validation in view layer

4. **Security**:
   - All endpoints protected with `@access_auth_middleware`
   - Account isolation enforced at query level
   - Task ownership verified before comment operations

## Testing

Comprehensive test coverage including:
- ✅ Create comment (success cases)
- ✅ Create comment (validation errors)
- ✅ Get comments (list and single)
- ✅ Update comment
- ✅ Delete comment
- ✅ Authentication checks
- ✅ Account isolation tests
- ✅ Pagination tests
- ✅ Error handling

Total: 17+ test cases in `test_comment_api.py`

## Files Changed

### Backend Module
- `src/apps/backend/modules/comment/types.py` - Data transfer objects
- `src/apps/backend/modules/comment/errors.py` - Custom exceptions
- `src/apps/backend/modules/comment/comment_service.py` - Service layer
- `src/apps/backend/modules/comment/internal/comment_reader.py` - Read operations
- `src/apps/backend/modules/comment/internal/comment_writer.py` - Write operations
- `src/apps/backend/modules/comment/internal/comment_util.py` - Utilities
- `src/apps/backend/modules/comment/internal/store/comment_model.py` - MongoDB model
- `src/apps/backend/modules/comment/internal/store/comment_repository.py` - Repository
- `src/apps/backend/modules/comment/rest_api/comment_view.py` - HTTP handlers
- `src/apps/backend/modules/comment/rest_api/comment_router.py` - Routes
- `src/apps/backend/modules/comment/rest_api/comment_rest_api_server.py` - Blueprint
- `src/apps/backend/server.py` - Route registration

### Tests
- `tests/modules/comment/__init__.py`
- `tests/modules/comment/base_test_comment.py` - Base test class
- `tests/modules/comment/test_comment_api.py` - Test cases

## Testing Instructions

```bash
# Run comment API tests
pytest tests/modules/comment/test_comment_api.py -v
```

## Trade-offs & Technical Debt

1. **Task Validation**: Comments verify task existence before creation. This adds a DB query but ensures data integrity. Could be optimized with caching if needed.

2. **No Nested Comments**: Comments are flat (no reply-to functionality). This keeps the model simple but could be extended later if needed.

3. **Soft Delete Only**: Comments are soft-deleted (active flag). This preserves data but doesn't free up space. Consider archival strategy for production.
```

### Key Files for Task #1 PR

```
src/apps/backend/modules/comment/
├── __init__.py
├── types.py
├── errors.py
├── comment_service.py
├── internal/
│   ├── __init__.py
│   ├── comment_reader.py
│   ├── comment_writer.py
│   ├── comment_util.py
│   └── store/
│       ├── __init__.py
│       ├── comment_model.py
│       └── comment_repository.py
└── rest_api/
    ├── __init__.py
    ├── comment_view.py
    ├── comment_router.py
    └── comment_rest_api_server.py

src/apps/backend/server.py (1 change - route registration)

tests/modules/comment/
├── __init__.py
├── base_test_comment.py
└── test_comment_api.py
```

---

## Task #2 PR Details

### PR Title
```
feat: Add frontend interface for task CRUD operations (Bonus)
```

### PR Description Template

```markdown
## Summary
Implements a complete frontend interface for managing tasks with Create, Read, Update, and Delete operations using the existing task APIs.

## Changes
- Created task service for API communication
- Built task list page with pagination
- Implemented task form component for create/edit
- Added task card component for display
- Integrated with existing authentication and routing

## Features

### Task List Page (`/tasks`)
- ✅ View all tasks with pagination
- ✅ Create new tasks
- ✅ Edit existing tasks
- ✅ Delete tasks (with confirmation)
- ✅ Loading states
- ✅ Error handling with toast notifications

### Task Form
- ✅ Reusable form for create and edit
- ✅ Form validation using Formik + Yup
- ✅ Title and description fields
- ✅ Cancel/Save actions

### Task Card
- ✅ Display task title and description
- ✅ Edit and Delete action buttons
- ✅ Responsive design

## Architecture Decisions

1. **Service Layer Pattern**: 
   - Followed existing pattern from `AccountService` and `AuthService`
   - Uses `APIService` base class for consistency
   - All API calls include authentication headers

2. **Component Structure**:
   - Main page component (`index.tsx`) handles state and orchestration
   - Separate components for form and card for reusability
   - Inline form modal pattern for better UX

3. **State Management**:
   - React hooks (useState) for local state
   - No global state needed - fetches on mount
   - Optimistic UI updates after mutations

4. **Form Handling**:
   - Formik for form state management
   - Yup for schema validation (matches backend requirements)
   - Consistent error display pattern

5. **Routing**:
   - Added to protected routes (requires authentication)
   - Uses existing route constants
   - Follows existing route structure

## User Experience

1. **Access Control**: All operations require authentication
2. **Feedback**: Toast notifications for success/error states
3. **Confirmation**: Delete requires user confirmation
4. **Loading States**: Clear loading indicators during API calls
5. **Error Handling**: User-friendly error messages

## Files Changed

### Frontend Components
- `src/apps/frontend/pages/tasks/index.tsx` - Main task list page
- `src/apps/frontend/pages/tasks/task-form.tsx` - Create/Edit form
- `src/apps/frontend/pages/tasks/task-card.tsx` - Task display card

### Service & Types
- `src/apps/frontend/services/task.service.ts` - API client
- `src/apps/frontend/types/task.ts` - TypeScript types

### Configuration
- `src/apps/frontend/pages/index.ts` - Export Tasks component
- `src/apps/frontend/routes/protected.tsx` - Add route
- `src/apps/frontend/services/index.ts` - Export TaskService
- `src/apps/frontend/types/index.ts` - Export Task type

## Testing Instructions

1. Start the backend server
2. Start the frontend dev server
3. Log in with valid credentials
4. Navigate to `/tasks`
5. Test all CRUD operations:
   - Create a new task
   - Edit an existing task
   - Delete a task
   - Verify pagination (if more than 10 tasks)

## Trade-offs & Technical Debt

1. **No Task Comments UI**: The comment APIs exist but the UI wasn't implemented. This keeps the scope focused on task CRUD only.

2. **Inline Form Modal**: Form opens inline rather than in a separate route. This is faster but could be improved with proper modal component if needed.

3. **Simple Pagination**: Basic previous/next pagination. Could be enhanced with page number buttons and jump-to-page functionality.

4. **No Filtering/Sorting**: Task list shows all tasks. Could add filtering by status, date, etc. in future iterations.

5. **No Optimistic Updates**: UI waits for API response. Could add optimistic updates for better perceived performance.

6. **Form Validation**: Client-side only. Backend validation still catches errors and displays them.
```

### Key Files for Task #2 PR

```
src/apps/frontend/
├── pages/
│   └── tasks/
│       ├── index.tsx
│       ├── task-form.tsx
│       └── task-card.tsx
├── services/
│   └── task.service.ts
├── types/
│   └── task.ts
├── pages/index.ts (1 change)
├── routes/protected.tsx (1 change)
├── services/index.ts (1 change)
└── types/index.ts (1 change)
```

---

## Video Walkthrough Outline

Create a short video (5-10 minutes) covering:

### 1. Your Approach (2-3 min)

**For Task #1:**
- "I analyzed the existing `task` module to understand the architecture pattern"
- "I replicated the exact same structure for the `comment` module"
- "Started with types/errors, then service layer, then internal implementation, then REST API"
- "Created comprehensive tests following the existing test patterns"

**For Task #2:**
- "I reviewed existing frontend patterns (AuthService, AccountService)"
- "Created a service layer first, then built UI components"
- "Followed React best practices with hooks and component separation"
- "Used existing UI components and styling patterns"

### 2. Key Decisions (3-4 min)

**Task #1 Decisions:**
1. **Why same module pattern?**
   - Consistency with codebase
   - Easy for other developers to understand
   - Maintainability

2. **Why soft delete?**
   - Data retention (audit trail)
   - Can be restored if needed
   - Standard pattern in the codebase

3. **Why verify task exists?**
   - Data integrity
   - Better error messages
   - Prevents orphaned comments

4. **Why comprehensive tests?**
   - CRUD operations need thorough testing
   - Security (auth, account isolation)
   - Edge cases (pagination, validation)

**Task #2 Decisions:**
1. **Why inline form modal?**
   - Better UX (no page navigation)
   - Faster interactions
   - Simpler state management

2. **Why Formik + Yup?**
   - Already used in the codebase
   - Consistent validation approach
   - Matches backend validation rules

3. **Why separate components?**
   - Reusability (TaskCard, TaskForm)
   - Single responsibility principle
   - Easier to test and maintain

4. **Why pagination?**
   - Performance (doesn't load all tasks)
   - Scalability
   - Better user experience

### 3. Trade-offs & Technical Debt (2-3 min)

**Task #1:**
- ✅ **Done well**: Comprehensive tests, proper validation, security
- ⚠️ **Trade-offs**:
  - No nested comments (kept simple)
  - Soft delete only (could add hard delete later)
  - Task validation adds DB query (could cache)

**Task #2:**
- ✅ **Done well**: Clean component structure, proper error handling
- ⚠️ **Trade-offs**:
  - No comments UI (out of scope)
  - Simple pagination (could add page numbers)
  - No filtering/sorting (could add later)
  - No optimistic updates (could improve UX)

### 4. Demo (2-3 min)

**For Task #1:**
- Show test run: `pytest tests/modules/comment/test_comment_api.py -v`
- Demonstrate API endpoints with curl/Postman
- Show code structure in IDE

**For Task #2:**
- Show running application
- Demonstrate: Create task, Edit task, Delete task
- Show pagination working
- Show error handling (invalid input, network error)

---

## Creating the PRs

### Step 1: Create Feature Branches

```bash
# For Task #1
git checkout -b feature/task-1-comment-apis
git add src/apps/backend/modules/comment/
git add tests/modules/comment/
git add src/apps/backend/server.py
git commit -m "feat: Add CRUD APIs for task comments"
git push origin feature/task-1-comment-apis
# Create PR from this branch

# For Task #2 (after Task #1 is merged or on a new branch from main)
git checkout -b feature/task-2-frontend-task-crud
git add src/apps/frontend/pages/tasks/
git add src/apps/frontend/services/task.service.ts
git add src/apps/frontend/types/task.ts
git add src/apps/frontend/pages/index.ts
git add src/apps/frontend/routes/protected.tsx
git add src/apps/frontend/services/index.ts
git add src/apps/frontend/types/index.ts
git commit -m "feat: Add frontend interface for task CRUD operations"
git push origin feature/task-2-frontend-task-crud
# Create PR from this branch
```

### Step 2: PR Checklist

- [ ] All files are added
- [ ] Code follows existing patterns
- [ ] No linting errors
- [ ] Tests pass
- [ ] PR description is complete
- [ ] Screenshots/video attached

---

## Quick Reference: Files Created

### Task #1 Files (14 files)
- 11 backend module files
- 1 server.py change
- 3 test files

### Task #2 Files (7 files)
- 3 component files
- 1 service file
- 1 type file
- 2 configuration changes

---

Good luck with your submission! 🚀

