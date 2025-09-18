// src/components/Sidebar.js
import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ role = "student" }) {
  // construct base path /student or /admin
  const base = `/${role}`;

  const linkClass = ({ isActive }) =>
    isActive ? "sidebar-link active-link" : "sidebar-link";

  return (
    <aside className="sidebar">
      <ul>
        <li><NavLink to={`${base}/dashboard`} className={linkClass}>🏠 Dashboard</NavLink></li>
        <li><NavLink to={`${base}/profile`} className={linkClass}>📌 Profile</NavLink></li>
        <li><NavLink to={`${base}/admission`} className={linkClass}>📄 Admission Status</NavLink></li>
        <li><NavLink to={`${base}/fee-management`} className={linkClass}>💰 Fee Details</NavLink></li>
        <li><NavLink to={`${base}/hostel-management`} className={linkClass}>🏠 Hostel Details</NavLink></li>
        <li><NavLink to={`${base}/exam-results`} className={linkClass}>📊 Examination Results</NavLink></li>
        <li><NavLink to={`${base}/notifications`} className={linkClass}>🔔 Notifications</NavLink></li>
        <li><NavLink to={`${base}/settings`} className={linkClass}>⚙️ Settings</NavLink></li>
      </ul>
    </aside>
  );
}
