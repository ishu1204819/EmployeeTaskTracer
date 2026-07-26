import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import TasksPage from './pages/TasksPage';
import EmployeesPage from './pages/EmployeesPage';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <span className="nav-brand">📋 Task Tracker</span>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Tasks</NavLink>
          <NavLink to="/employees" className={({ isActive }) => isActive ? 'active' : ''}>Employees</NavLink>
        </div>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<TasksPage />} />
          <Route path="/employees" element={<EmployeesPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
