import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/admin.css";

export default function ManageFaculty() {
  // Use state to manage the theme (light/dark)
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    // Apply the theme class to the body element
    document.body.className = newTheme;
  };

  return (
    <div className="manage-faculty-container">
      <header>
        <h1>Manage Faculty</h1>
        <p>Add, update or remove faculty members</p>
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
            <h2>Faculty List</h2>
            <p>Faculty information and controls will appear here.</p>
          </div>
        </main>
      </div>
    </div>
  );
}