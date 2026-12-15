import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addTask, getTasks } from "../api";
import TaskItem from "../components/TaskItem";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchTasks = useCallback(async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setError("");
      const data = await getTasks(token);
      setTasks(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(requestError.message);
      if (requestError.message.toLowerCase().includes("token")) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  }, [navigate, token]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleAddTask = async (event) => {
    event.preventDefault();
    const title = newTask.trim();
    if (!title || saving) return;

    try {
      setSaving(true);
      setError("");
      await addTask(title, token);
      setNewTask("");
      await fetchTasks();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <main style={{ maxWidth: "720px", margin: "40px auto", padding: "0 20px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>My Tasks</h1>
        <button type="button" onClick={handleLogout}>Log out</button>
      </header>

      <form onSubmit={handleAddTask} style={{ display: "flex", gap: "8px" }}>
        <input
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="Add a task"
          aria-label="New task"
          maxLength={120}
          required
          style={{ flex: 1, padding: "10px" }}
        />
        <button type="submit" disabled={saving || !newTask.trim()}>
          {saving ? "Adding..." : "Add task"}
        </button>
      </form>

      {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}
      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>You do not have any tasks yet. Add your first task above.</p>
      ) : (
        <ul>
          {tasks.map((task) => <TaskItem key={task._id} task={task} />)}
        </ul>
      )}
    </main>
  );
};

export default Dashboard;
