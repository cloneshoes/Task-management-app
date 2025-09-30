import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import { Link } from "react-router-dom";

export default function TaskListPage() {
  const { tasks } = useContext(TaskContext);

  return (
    <div>
      <h2>All Tasks</h2>
      <p><Link to="/tasks/new">+ Add new task (coming next)</Link></p>

      {tasks.length === 0 ? (
        <p>No tasks yet — we'll add the TaskForm in the next step.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((t) => (
            <li key={t.id} style={{ marginBottom: 12, padding: 12, background: "var(--card-bg)", borderRadius: 8, boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
              <strong>{t.title}</strong>
              <div style={{ marginTop: 6 }}>
                <Link to={`/tasks/${t.id}`}>Details</Link>{" · "}
                <Link to={`/tasks/${t.id}/edit`}>Edit</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
