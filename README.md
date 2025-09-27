# Task Management

Full-stack MERN task management application (backend + client).

Stack
- Backend: Node.js, Express, MongoDB (Mongoose)
- Frontend: React (Vite) + Tailwind CSS

Quick overview
- Authentication (signup/login) using bcrypt + JWT.
- Protected task APIs (per-user scoping).
- Task CRUD (create, read list/detail, update, delete).
- Pagination, status and priority patch endpoints.
- Frontend: login/signup, dashboard (create/list tasks), task details/edit.
- Theme switcher (Light/Dark) with persisted preference.
- UX polish: icons, toasts, autofocus, animations, refined color system, nav improvements.

Features (implemented)
- User auth
  - Signup and login endpoints returning JWT.
  - Password hashing with bcrypt.
  - Auth middleware that protects `/api/tasks` routes.

- Tasks
  - Task model: title, description, dueDate, status (pending/completed), priority (low/medium/high), assignedUser.
  - Endpoints (protected):
    - GET /api/tasks?page=&limit= — paginated list scoped to authenticated user
    - POST /api/tasks — create task (assignedUser defaults to token user)
    - GET /api/tasks/:id — get single task (ownership enforced)
    - PUT /api/tasks/:id — update task
    - PATCH /api/tasks/:id/status — update only status
    - PATCH /api/tasks/:id/priority — update only priority
    - DELETE /api/tasks/:id — delete task

- Frontend
  - Vite + React app in `/client`.
  - Pages: Home (redirector), Login, Signup, Dashboard (protected), TaskDetails (protected).
  - Components: `TaskForm`, `TaskList`, `TaskDetails` view.
  - AuthProvider: stores JWT in `localStorage.token`, sets axios Authorization header (`setAuthToken`), exposes `login`, `signup`, `logout`.
  - Visuals: Tailwind styling, `react-icons`, consistent button styles, toastr-like brief notifications, autofocus on create form.

Extras and polish added during development
- Theme switcher (Light/Dark)
  - `client/src/context/ThemeProvider.jsx` toggles theme, persists to `localStorage.theme`, and toggles the `.dark` class on the document root.
  - Color tokens wired in `client/tailwind.config.cjs` to CSS variables so Tailwind utilities (e.g., `bg-primary`, `text-text`, `bg-card`) adapt to the selected theme.
  - Exact theme colors implemented:
    - Light: background `#f7f7f7`, text `#111111`, primary `#4f46e5`.
    - Dark: background `#1f2937`, text `#f9fafb`, primary `#8b5cf6`.

- UI/UX improvements
  - Navbar: active nav highlighting (using `NavLink`), theme toggle with sun/moon icon, consolidated logout into header.
  - TaskList: vibrant priority chips, status chips, per-item completed visuals (now toned down in dark mode), prev/next pagination buttons styled for both themes.
  - TaskForm: clears after create, autofocus on Title, toast confirmation, theme-aware inputs and buttons.
  - Animations: subtle `fade-in` and `float` animations added site-wide and applied to page entry and list items.
  - GooeyNav (animated nav) was added as an enhancement.

Project structure (important files)
- `server.js` — backend entry
- `models/` — Mongoose models (`userModel.js`, `taskModel.js`)
- `controllers/` — route handlers for auth and tasks
- `routes/` — `authRoutes.js`, `taskRoutes.js`
- `middleware/authMiddleware.js` — JWT verification
- `client/` — frontend app (Vite)
  - `client/src/context/AuthProvider.jsx` — authentication state + helpers
  - `client/src/context/ThemeProvider.jsx` — theme management
  - `client/src/components/TaskForm.jsx`, `TaskList.jsx` — main UI
  - `client/src/App.jsx`, `client/src/main.jsx` — routing and layout
  - `client/tailwind.config.cjs` and `client/src/index.css` — Tailwind and CSS variable theme wiring

Setup (development)
1) Backend
  - Copy `.env.example` to `.env` and set:
    ```env
    MONGO_URI=<your-mongodb-uri>
    JWT_SECRET=<a-strong-secret>
    PORT=5000
    ```
  - Install and run the backend:
    ```powershell
    npm install
    npm run dev
    ```

2) Frontend
  - Install and run the client:
    ```powershell
    cd client
    npm install
    npm run dev
    ```
  - The frontend reads `VITE_API_URL` if provided; otherwise it uses `http://localhost:5000`.

How to use the app (manual smoke test)
1. Open the client URL (Vite shows it, usually `http://localhost:5173`).
2. Sign up or login.
3. Create a task via the Create Task form.
4. Toggle status/priority directly from the list or open task details to edit.
5. Mark as completed — the UI will show the item as cleared (subtle in dark mode).

Troubleshooting
- Vite unresolved import for `react-icons`: run `cd client && npm install react-icons`.
- If colors or theme don't update, ensure `client/src/index.css` is loaded and that `ThemeProvider` sets the `.dark` class on the document root (check `localStorage.theme`).
- If backend returns 401 on protected routes, ensure the frontend has `localStorage.token` and axios Authorization header is set (check `client/src/services/api.js`).

Testing & lint
- There are no automated tests included by default. A recommended next step is to add Jest + Supertest for backend endpoints and React Testing Library for frontend components.

Next steps / suggestions
- Add a Kanban drag-and-drop board view (optional) using react-beautiful-dnd or @dnd-kit.
- Add automated tests for authentication flows and a couple of task CRUD flows.
- Add ESLint + Prettier and a pre-commit hook for consistent formatting.

Changelog (high level of user-visible changes done during this session)
- Implemented full auth (bcrypt + JWT) and protected task APIs.
- Implemented frontend pages (Login, Signup, Dashboard, TaskDetails) and components (TaskForm, TaskList).
- Added theme switcher (Light/Dark) with persistent preference and Tailwind variable wiring.
- Added animations and visual polish (icons, toasts, autofocus, NavLink active states, GooeyNav, responsive UI tweaks).
- Fixed backend deletion bug (replaced deprecated remove() with deleteOne()).
- Resolved Vite react-icons import by adding dependency to `client`.

License
- MIT (adjust as needed)

If you want, I can:
- Run the client and backend dev servers and do a full smoke test now.
- Add unit/integration tests for the backend and frontend.
- Sweep the project for any remaining hard-coded color classes and convert them to theme tokens.
