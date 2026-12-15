# Task Manager

A full-stack task management application with a React frontend and a Node.js/Express API backed by MongoDB.

## Stack

- Frontend: React
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Authentication: JSON Web Tokens and bcrypt password hashing

## Repository Structure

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

## Prerequisites

- Node.js 22.9+ (for the built-in `--env-file-if-exists` option)
- MongoDB running locally or a MongoDB connection string
- npm

## Setup

Install backend dependencies from the repository root:

```bash
npm install
```

Create a local `.env` file based on `.env.example` and set a long, random JWT secret and your MongoDB URI.

Start the backend:

```bash
npm start
```

The API listens on port 5000 by default. A health endpoint is available at `http://localhost:5000/api/health`.

## Frontend

Install and run the React frontend in a separate terminal:

```bash
cd frontend
npm install
npm start
```

## API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in and receive a JWT |
| POST | `/api/tasks` | Create a task (Bearer token required) |
| GET | `/api/tasks` | List the signed-in user's tasks |

## Environment Variables

See `.env.example`. Never commit your real `.env` file or production secrets.

## Security Notes

- Passwords are hashed before storage.
- Task endpoints require a valid JWT.
- Use a unique, high-entropy JWT secret and restrict `CLIENT_ORIGIN` in deployed environments.
- Configure HTTPS and production-grade rate limiting before public deployment.
