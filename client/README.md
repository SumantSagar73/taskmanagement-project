# Client (React + Vite)

This folder contains the React frontend built with Vite and Tailwind CSS.

Prerequisites
- Node.js 18+ recommended

Install and run

```powershell
cd client
npm install
npm run dev
```

Open the Local URL printed by Vite (typically http://localhost:5173).

Configuration
- The client will use `VITE_API_URL` from the environment if set; otherwise it defaults to `http://localhost:5000`.

Troubleshooting
- If Vite reports unresolved imports like `Failed to resolve import 'react-icons/...'`, install `react-icons` in the client folder:

```powershell
cd client
npm install react-icons
```

- If styles look off, ensure Tailwind CSS is installed and the dev server is running. The Vite dev server auto-refreshes styles during development.

Notes
- The client stores JWT in `localStorage.token` and sets it on the axios instance in `src/services/api.js`.
- Routes are configured in `src/main.jsx` and the app layout is in `src/App.jsx`.
