import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../../styles/student.css";

export default function Dashboard() {
  // Use state to manage the theme (light/dark)
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    // Apply the theme class to the body element
    document.body.className = newTheme;
  };

  return (
    <div className="student-wrapper">
      <header className="student-header">
        <h1>Student Dashboard</h1>
        {/* Use the state-based toggle function */}
        <button className="toggle-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌞" : "🌙"}
        </button>
      </header>

      <div className="student-container">
        {/* Sidebar */}
        <nav className="student-sidebar">
          <ul>
            <li><Link to="/student/dashboard"><i className="fas fa-home"></i> Dashboard</Link></li>
            <li><Link to="/student/profile"><i className="fas fa-user"></i> Profile</Link></li>
            <li><Link to="/student/admission"><i className="fas fa-book"></i> Admission</Link></li>
            <li><Link to="/student/fee"><i className="fas fa-money-bill"></i> Fees</Link></li>
            <li><Link to="/student/hostel"><i className="fas fa-building"></i> Hostel</Link></li>
            <li><Link to="/student/examination"><i className="fas fa-pencil-alt"></i> Examinations</Link></li>
            <li><Link to="/student/notifications"><i className="fas fa-bell"></i> Notifications</Link></li>
          </ul>
        </nav>

        {/* Main Dashboard */}
        <main className="student-main">
          <div className="card">
            <h2>Welcome Back, Student!</h2>
            <p>Here is your quick overview:</p>
            <ul>
              <li>📚 Courses Enrolled: <strong>5</strong></li>
              <li>💰 Pending Fees: <strong>₹ 12,000</strong></li>
              <li>🏠 Hostel Room: <strong>B-204</strong></li>
              <li>📝 Upcoming Exam: <strong>Maths (20th Sept)</strong></li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}