import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/admin.css";

export default function Settings() {
  // Use state to manage the theme (light/dark)
  const [theme, setTheme] = useState("light");
  // Use state for form elements, such as the notification checkbox
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    // Apply the theme class to the body element
    document.body.className = newTheme;
  };

  const handleNotificationsChange = () => {
    setNotificationsEnabled(!notificationsEnabled);
  };

  const handleSaveSettings = () => {
    // This is where you would send the settings data to your backend API
    console.log("Saving settings:", {
      notificationsEnabled,
      theme,
    });
    alert("Settings saved!");
  };

  return (
    <div className="settings-container">
      <header>
        <h1>System Settings</h1>
        <p>Update your application preferences</p>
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
            <h2>Preferences</h2>
            <label>
              <input
                type="checkbox"
                checked={notificationsEnabled}
                onChange={handleNotificationsChange}
              />{" "}
              Enable Notifications
            </label>
            <br />
            {/* This checkbox can control the same state as the toggle button */}
            <label>
              <input
                type="checkbox"
                checked={theme === "dark"}
                onChange={toggleTheme}
              />{" "}
              Dark Mode
            </label>
            <br />
            {/* The save button is now functional and uses an onClick handler */}
            <button className="btn" onClick={handleSaveSettings}>Save Settings</button>
          </div>
        </main>
      </div>
    </div>
  );
}