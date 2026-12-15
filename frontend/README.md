# Task Manager Frontend

This is the React client for the Task Manager application.

## Features

- Register a new account or log in.
- View the tasks associated with the signed-in account.
- Add a task and see request/loading feedback.
- Log out and return to the login page.

## Run locally

From this directory:

```bash
npm install
npm start
```

The development server opens at `http://localhost:3000`.

The API defaults to `http://localhost:5000/api`. To use a different backend URL, set `REACT_APP_API_URL` before starting the app.

## Build

```bash
npm run build
```

The production build is written to the `build/` directory.
