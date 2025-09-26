# Task Management - Backend Scaffold

This is a minimal Node/Express/MongoDB backend scaffold for a MERN stack project.

Features
- Express server
- Mongoose connection helper
- Basic `Task` model and CRUD controllers
- JSON/CORS/dotenv middleware

Quick start
1. Copy `.env.example` to `.env` and edit `MONGO_URI` if needed.
2. Install deps: `npm install`
3. Run in dev mode: `npm run dev`

Environment
- Create a `.env` file in the project root (you can copy `.env.example`).
- Required variables:
	- `MONGO_URI` - MongoDB connection string (e.g. `mongodb://localhost:27017/taskdb`).
	- `PORT` - optional, defaults to 5000.

Try it (examples)
- List tasks:

	curl http://localhost:5000/api/tasks

- Create a task:

	curl -X POST http://localhost:5000/api/tasks -H "Content-Type: application/json" -d "{\"title\":\"Buy milk\"}"


API endpoints
- GET /api/tasks
- POST /api/tasks
- GET /api/tasks/:id
- PUT /api/tasks/:id
- DELETE /api/tasks/:id
