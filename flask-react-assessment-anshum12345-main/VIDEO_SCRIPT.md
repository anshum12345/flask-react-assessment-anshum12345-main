# Video Walkthrough Script

Use this as a guide for recording your 5-10 minute walkthrough video.

## Introduction (30 seconds)

"Hi, I'm [Your Name], and I'm submitting my assessment for the Flask-React application. I've completed both Task #1 - Backend Comment APIs, and Task #2 - Frontend Task Management Interface. Let me walk you through my approach, key decisions, and trade-offs."

---

## Task #1: Backend Comment APIs (3-4 minutes)

### 1. Approach (1 minute)

[Screen: Show backend/modules/comment directory structure]

"Let me start with Task #1. I analyzed the existing codebase and found that it follows a consistent modular architecture pattern, best exemplified by the `task` module. 

My approach was to:
1. Study the task module structure thoroughly
2. Replicate the exact same pattern for comments
3. Start with the foundation - types and errors
4. Build the service layer
5. Implement the internal layer (reader/writer/repository)
6. Create the REST API layer
7. Write comprehensive tests

This approach ensured consistency and maintainability."

[Screen: Show file structure comparison between task and comment modules]

### 2. Key Decisions (2 minutes)

#### Decision 1: Module Structure Pattern
[Screen: Show comment_service.py]

"I decided to follow the exact same module pattern as tasks because:
- It maintains consistency with the codebase
- Other developers can easily understand it
- It's proven to work well for similar entities"

#### Decision 2: Soft Delete Pattern
[Screen: Show comment_model.py with active field]

"I used soft delete (active flag) instead of hard delete because:
- The codebase already uses this pattern
- It preserves data for audit trails
- Comments can be restored if needed
- It's safer in production environments"

#### Decision 3: Task Validation
[Screen: Show comment_writer.py - create_comment method]

"I verify that the task exists before allowing comment creation. This:
- Ensures data integrity
- Provides better error messages
- Prevents orphaned comments
- Adds a small overhead but is worth it for correctness"

#### Decision 4: Comprehensive Testing
[Screen: Show test_comment_api.py]

"I wrote 17+ test cases covering:
- All CRUD operations
- Validation errors
- Authentication requirements
- Account isolation (security)
- Pagination
- Edge cases

This ensures reliability and catches regressions early."

[Screen: Run tests]
```bash
pytest tests/modules/comment/test_comment_api.py -v
```

### 3. Trade-offs (1 minute)

[Screen: Show code structure]

"Here are the trade-offs I made:

**What I did well:**
- Comprehensive test coverage
- Proper security (account isolation)
- Following established patterns

**Trade-offs:**
1. **No nested comments**: Comments are flat. I kept it simple, but this could be extended with a parent_comment_id if replies are needed later.

2. **Soft delete only**: Comments are soft-deleted. In production, you might want an archival strategy or scheduled cleanup.

3. **Task validation overhead**: Each comment creation checks if the task exists. For high-volume scenarios, this could be optimized with caching.

These are reasonable trade-offs for an MVP that can be enhanced based on real usage patterns."

---

## Task #2: Frontend Task Management (3-4 minutes)

### 1. Approach (1 minute)

[Screen: Show frontend/pages/tasks directory]

"For Task #2, I studied the existing frontend patterns:
- How services are structured (AuthService, AccountService)
- Component patterns and styling
- Routing and authentication

My approach:
1. Created the service layer first (API client)
2. Built reusable components (TaskCard, TaskForm)
3. Created the main page component
4. Integrated with existing routing and auth
5. Added proper error handling and UX feedback"

[Screen: Show task.service.ts]

### 2. Key Decisions (2 minutes)

#### Decision 1: Service Layer Pattern
[Screen: Show task.service.ts extending APIService]

"I followed the exact same pattern as existing services:
- Extends APIService base class
- Consistent method signatures
- Proper authentication headers
- Error handling built-in"

#### Decision 2: Inline Form Modal
[Screen: Show tasks/index.tsx with form state]

"I chose an inline form modal approach because:
- Faster UX - no page navigation
- Simpler state management
- Users stay in context
- Easier to implement

The form appears/disappears based on state, which is cleaner than routing."

#### Decision 3: Component Separation
[Screen: Show task-card.tsx and task-form.tsx]

"I separated concerns into distinct components:
- **TaskCard**: Reusable display component
- **TaskForm**: Reusable form for create/edit
- **Main Page**: Orchestrates everything

This follows the Single Responsibility Principle and makes components easier to test and maintain."

#### Decision 4: Formik + Yup Validation
[Screen: Show task-form.tsx with Formik]

"I used Formik and Yup (already in the codebase) because:
- Consistent with existing forms
- Matches backend validation
- Provides great UX
- Type-safe validation schemas"

### 3. Trade-offs & Demo (1.5 minutes)

[Screen: Run the application]

"Let me show you the interface in action..."

[Live Demo]:
1. Navigate to /tasks
2. Create a new task
3. Edit the task
4. Show pagination (if applicable)
5. Delete a task (show confirmation)
6. Show error handling (try invalid input)

"Here are my trade-offs:

**What I did well:**
- Clean component structure
- Proper error handling
- Good user feedback (toasts)
- Consistent with codebase patterns

**Trade-offs:**
1. **No comments UI**: The comment APIs exist but I focused on task CRUD only. This keeps scope manageable.

2. **Simple pagination**: Just Previous/Next buttons. Could add page numbers and jump-to-page for better UX.

3. **No filtering/sorting**: Shows all tasks. Could add filters (by status, date) in future iterations.

4. **No optimistic updates**: UI waits for API response. Could update optimistically for better perceived performance.

5. **Client-side validation only**: Backend still validates, but we could show backend errors more prominently.

These are reasonable trade-offs for an MVP that prioritizes core functionality over advanced features."

---

## Summary (30 seconds)

"To summarize:
- Task #1: Complete CRUD APIs for comments with comprehensive tests, following established patterns
- Task #2: Full-featured task management UI with create, edit, delete, and pagination

Both tasks follow the codebase conventions, include proper error handling, and are ready for production use. Thank you for reviewing my work!"

---

## Tips for Recording

1. **Screen Recording**: Use OBS, Loom, or Zoom screen recording
2. **Audio**: Use a good microphone, speak clearly
3. **Pacing**: Take your time, don't rush
4. **Show Code**: Zoom in on important sections
5. **Live Demo**: Actually run the code, don't just show screenshots
6. **Edit**: Cut out long pauses or mistakes
7. **Keep it under 10 minutes**: Be concise but thorough

---

## Key Points to Emphasize

✅ **Consistency**: I followed existing patterns  
✅ **Security**: Proper authentication and account isolation  
✅ **Testing**: Comprehensive test coverage  
✅ **UX**: Good user experience with error handling  
✅ **Maintainability**: Clean, well-organized code  
✅ **Trade-offs**: Thoughtful decisions with room for improvement

Good luck with your video! 🎬

