import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";


function Layout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div className="bg-dark text-white p-3" style={{ width: "250px", minHeight: "100vh" }}>
        <h4>AI EDU</h4>
        <ul className="list-unstyled">
          {user?.role === "student" && (
            <>
              <li><Link to="/student/dashboard" className="text-white">Dashboard</Link></li>
              <li><Link to="/student/profile" className="text-white">Profile</Link></li>
              <li><Link to="/student/fee-management" className="text-white">Fee Management</Link></li>
              <li><Link to="/student/hostel-management" className="text-white">Hostel Management</Link></li>
              <li><Link to="/student/exam-results" className="text-white">Exam Results</Link></li>
              <li><Link to="/student/notifications" className="text-white">Notifications</Link></li>
              <li><Link to="/student/settings" className="text-white">Settings</Link></li>
            </>
          )}
          {user?.role === "admin" && (
            <>
              <li><Link to="/admin/dashboard" className="text-white">Dashboard</Link></li>
              <li><Link to="/admin/manage-students" className="text-white">Manage Students</Link></li>
              <li><Link to="/admin/manage-faculty" className="text-white">Manage Faculty</Link></li>
              <li><Link to="/admin/fee-management" className="text-white">Fee Management</Link></li>
              <li><Link to="/admin/hostel-management" className="text-white">Hostel Management</Link></li>
              <li><Link to="/admin/exam-results" className="text-white">Exam Results</Link></li>
              <li><Link to="/admin/notifications" className="text-white">Notifications</Link></li>
              <li><Link to="/admin/settings" className="text-white">Settings</Link></li>
            </>
          )}
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4">
        <div className="d-flex justify-content-between mb-3">
          <h2>Welcome, {user?.username || "Guest"}</h2>
          {user && <button className="btn btn-danger" onClick={logout}>Logout</button>}
        </div>
        {children}
      </div>
    </div>
  );
}

export default Layout;
