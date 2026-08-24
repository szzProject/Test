import { useEffect, useMemo, useState } from "react";
import { api, type Task } from "./api";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const remaining = useMemo(
    () => tasks.filter((t) => !t.done).length,
    [tasks],
  );

  async function refresh() {
    try {
      setTasks(await api.listTasks());
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    try {
      const created = await api.createTask(value);
      setTasks((prev) => [created, ...prev]);
      setTitle("");
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function toggle(id: string) {
    const updated = await api.toggleTask(id);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function remove(id: string) {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="app">
      <div className="card">
        <header className="header">
          <h1>Tasks</h1>
          <p className="subtitle">
            {loading
              ? "Loading…"
              : `${remaining} of ${tasks.length} remaining`}
          </p>
        </header>

        <form className="composer" onSubmit={addTask}>
          <input
            aria-label="New task title"
            placeholder="What needs doing?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        {error && <p className="error">{error}</p>}

        <ul className="list">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? "item done" : "item"}>
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => void toggle(task.id)}
                />
                <span className="title">{task.title}</span>
              </label>
              <button
                className="delete"
                aria-label={`Delete ${task.title}`}
                onClick={() => void remove(task.id)}
              >
                ×
              </button>
            </li>
          ))}
          {!loading && tasks.length === 0 && (
            <li className="empty">Nothing here yet — add your first task.</li>
          )}
        </ul>
      </div>
      <footer className="foot">Express API · React · Vite</footer>
    </div>
  );
}
