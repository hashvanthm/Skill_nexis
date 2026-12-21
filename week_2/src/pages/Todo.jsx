import { useState } from "react";

export default function Todo() {
  const [task, setTask] = useState("");
  const [items, setItems] = useState([]);

  function handleAdd(e) {
    e.preventDefault();
    const trimmed = task.trim();
    if (!trimmed) return;
    setItems((prev) => [...prev, { id: Date.now(), text: trimmed }]);
    setTask("");
  }

  function handleDelete(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <section>
      <h1 style={{ marginBottom: "1rem" }}>To-Do App</h1>
      <form onSubmit={handleAdd} style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a task..."
          style={{ flex: 1, padding: "0.6rem", borderRadius: "6px", border: "1px solid #cbd5e1" }}
        />
        <button
          type="submit"
          style={{ padding: "0.6rem 1rem", borderRadius: "6px", border: 0, background: "#2563eb", color: "#fff", cursor: "pointer" }}
        >
          Add
        </button>
      </form>

      <ul style={{ listStyle: "none", display: "grid", gap: "0.5rem" }}>
        {items.map((item) => (
          <li
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#fff",
              padding: "0.75rem 1rem",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            <span>{item.text}</span>
            <button
              onClick={() => handleDelete(item.id)}
              style={{ border: 0, background: "#dc2626", color: "#fff", padding: "0.3rem 0.65rem", borderRadius: "6px", cursor: "pointer" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
