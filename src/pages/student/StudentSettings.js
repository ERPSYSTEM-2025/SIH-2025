import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../../styles/student.css";

export default function StudentSettings() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    // Apply the dark mode class to the body for global styling
    document.body.className = newMode ? "dark" : "";
  };

  return (
    <div className={`d-flex ${isSidebarOpen ? "" : "toggled"}`}>
      {/* Sidebar */}
      <div className="border-end" id="sidebar-wrapper">
        <div className="sidebar-heading text-center py-4 fs-4 fw-bold text-uppercase border-bottom">
          Student Portal
        </div>
        <div className="list-group list-group-flush my-3">
          {/* Use the <Link> component for SPA navigation */}
          <Link to="/student/dashboard" className="list-group-item list-group-item-action">
            <i className="fas fa-home me-2"></i>Dashboard
          </Link>
          <Link to="/student/profile" className="list-group-item list-group-item-action">
            <i className="fas fa-user me-2"></i>Profile
          </Link>
          <Link to="/student/admission" className="list-group-item list-group-item-action">
            <i className="fas fa-book me-2"></i>Admission Status
          </Link>
          <Link to="/student/fee-management" className="list-group-item list-group-item-action">
            <i className="fas fa-money-bill-wave me-2"></i>Fee
          </Link>
          <Link to="/student/hostel-management" className="list-group-item list-group-item-action">
            <i className="fas fa-building me-2"></i>Hostel
          </Link>
          <Link to="/student/exam-results" className="list-group-item list-group-item-action">
            <i className="fas fa-chart-line me-2"></i>Examination Results
          </Link>
          <Link to="/student/notifications" className="list-group-item list-group-item-action">
            <i className="fas fa-bell me-2"></i>Notifications
          </Link>
          <Link to="/student/settings" className="list-group-item list-group-item-action active">
            <i className="fas fa-cogs me-2"></i>Settings
          </Link>
        </div>
      </div>

      {/* Page Content */}
      <div id="page-content-wrapper" className="flex-grow-1">
        <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
          <div className="container-fluid">
            {/* Use the state-based toggle for the sidebar */}
            <button className="btn btn-primary" onClick={toggleSidebar}>
              <i className="fas fa-bars"></i>
            </button>
            <button className="btn btn-outline-secondary ms-auto" onClick={toggleMode}>
              {darkMode ? "🌙 Dark" : "🌞 Light"}
            </button>
          </div>
        </nav>

        <div className="container-fluid py-4">
          <h2 className="mb-4">Settings</h2>
          <div className="card p-4">
            <h5 className="card-title">Preferences</h5>

            <div className="section mt-3">
              <div className="info-box">
                <i className="fas fa-moon"></i> Toggle Dark Mode from header
              </div>
              <div className="info-box">
                <i className="fas fa-bell"></i> Notification settings coming soon
              </div>
              <div className="info-box">
                <i className="fas fa-lock"></i> Change password feature coming soon
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}