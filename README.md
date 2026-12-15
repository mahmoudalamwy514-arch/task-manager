# Task Manager

A simple full-stack task manager with user registration, login, and a personal task list. The frontend is built with React, and the API uses Express and MongoDB.

## Features

- Create an account and log in.
- Store passwords as bcrypt hashes.
- Issue a JWT after successful registration or login.
- Create tasks for the signed-in user.
- Retrieve only the signed-in user's tasks.
- Show loading and request errors in the frontend.

## Tech stack

- React and React Router
- Node.js and Express
- MongoDB and Mongoose
- JSON Web Tokens
- bcryptjs

## Project structure

```text
task-manager/
├── Backend/
│   ├── Controllers/
│   ├── Middleware/
│   ├── Models/
│   └── Routes/
├── frontend/
│   └── src/
├── server.js
├── package.json
└── .env.example
```

## Requirements

- Node.js 22.9 or newer
- npm
- A local MongoDB server or MongoDB connection URI

## Backend setup

From the repository root:

```bash
npm install
```

Copy `.env.example` to `.env` and set a unique, random value for `JWT_SECRET`. Set `MONGODB_URI` to your MongoDB connection string.

Start the API:

```bash
npm start
```

The API uses port 5000 by default. Check that it is running at:

```text
http://localhost:5000/api/health
```

## Frontend setup

Open a second terminal:

```bash
cd frontend
npm ci
npm start
```

The frontend uses `http://localhost:5000/api` by default. To use another API address, set `REACT_APP_API_URL` before starting or building the frontend.

## API routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in and receive a token |
| POST | `/api/tasks` | Create a task (JWT required) |
| GET | `/api/tasks` | List the current user's tasks (JWT required) |

## Environment variables

| Variable | Purpose |
|---|---|
| `PORT` | API port (defaults to 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify tokens |
| `CLIENT_ORIGIN` | Optional frontend origin for CORS |

Never commit your real `.env` file or production secrets.

## Current scope and next steps

The current API supports creating and listing tasks. Editing, completing, and deleting tasks are not implemented yet. The frontend build currently succeeds, but its legacy Create React App dependency tree still has npm security advisories. Treat this as a learning project, not a production deployment, until the frontend tooling and remaining dependency advisories are addressed. Before production use, also add rate limiting, HTTPS, and secure token storage.
