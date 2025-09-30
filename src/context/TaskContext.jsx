import React, { createContext, useState } from "react";

export const TaskContext = createContext();

// Lightweight context for tasks. We'll extend with localStorage & more logic in later steps.
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([
    // optional seed example:
    // { id: "1", title: "Welcome task", description: "This is a sample task" }
  ]);

  const addTask = (task) => {
    const newTask = { ...task, id: Date.now().toString() };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (id, updatedFields) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}
