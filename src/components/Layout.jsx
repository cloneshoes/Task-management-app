import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

export default function Layout() {
  return (
    <div className="app-layout">
      <header className="header">
        <h1 className="brand">Task Manager</h1>
        <nav className="nav">
          <NavLink to="/" end className="nav-link">Home</NavLink>
          <NavLink to="/tasks" className="nav-link">Tasks</NavLink>
        </nav>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">© 2025 Task Manager</footer>
    </div>
  );
}
