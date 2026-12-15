const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${BASE_URL}${path}`, options);
  } catch (_error) {
    throw new Error("Could not reach the server. Check that the backend is running.");
  }

  let data = {};
  try {
    data = await response.json();
  } catch (_error) {
    data = {};
  }

  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }

  return data;
}

const jsonHeaders = { "Content-Type": "application/json" };

export const registerUser = (data) =>
  request("/auth/register", {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify(data),
  });

export const loginUser = (data) =>
  request("/auth/login", {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify(data),
  });

export const addTask = (title, token) =>
  request("/tasks", {
    method: "POST",
    headers: {
      ...jsonHeaders,
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title }),
  });

export const getTasks = (token) =>
  request("/tasks", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
