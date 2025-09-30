import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";

export default function TaskEditPage() {
  const { id } = useParams();
  const { tasks } = useContext(TaskContext);
  const task = tasks.find((t) => t.id === id);

  if (!task) return (
    <div>
      <p>Task not found.</p>
      <p><Link to="/tasks">Back to tasks</Link></p>
    </div>
  );

  return (
    <div>
      <h2>Edit: {task.title}</h2>
      <p>Task editing UI will go here in the next step.</p>
      <p><Link to={`/tasks/${id}`}>Back to details</Link></p>
    </div>
  );
}
