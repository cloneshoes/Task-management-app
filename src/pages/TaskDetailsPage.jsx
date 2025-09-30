import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";

export default function TaskDetailsPage() {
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
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <p><Link to={`/tasks/${id}/edit`}>Edit</Link> · <Link to="/tasks">Back</Link></p>
    </div>
  );
}
