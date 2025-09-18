import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/admin.css";

export default function FeeManagement() {
  // Use state to manage the theme (light/dark)
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    // Apply the theme class to the body element
    document.body.className = newTheme;
  };

  return (
    <div className="fee-management-container">
      <header>
        <h1>Fee Management</h1>
        <p>Track and manage student fee records</p>
        {/* Use the state-based toggle function */}
        <button className="toggle-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌞" : "🌙"}
        </button>
      </header>
      <div className="content-wrapper">
        <aside className="sidebar">
          <ul>
            {/* Use the <Link> component for SPA navigation */}
            <li><Link to="/admin/dashboard">🏠 Dashboard</Link></li>
            <li><Link to="/admin/manage-students">👨‍🎓 Manage Students</Link></li>
            <li><Link to="/admin/manage-faculty">👩‍🏫 Manage Faculty</Link></li>
            <li><Link to="/admin/fee-management">💰 Fee Management</Link></li>
            <li><Link to="/admin/hostel-management">🏠 Hostel Management</Link></li>
            <li><Link to="/admin/exam-results">📊 Examination Results</Link></li>
            <li><Link to="/admin/notifications">🔔 Notifications</Link></li>
            <li><Link to="/admin/settings">⚙️ Settings</Link></li>
          </ul>
        </aside>
        <main className="main">
          <div className="card">
            <h2>Fee Records</h2>
            <p>Student fee details will appear here.</p>
          </div>
        </main>
      </div>
    </div>
  );
}