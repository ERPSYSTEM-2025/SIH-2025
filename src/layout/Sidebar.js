import React from "react";
import { NavLink } from "react-router-dom";

function StudentSidebar() {
  return (
    <div className="sidebar">
      <ul>
        <li>
          <NavLink to="/student/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/student/profile" className={({ isActive }) => (isActive ? "active" : "")}>
            Profile
          </NavLink>
        </li>
        <li>
          <NavLink to="/student/fee-management" className={({ isActive }) => (isActive ? "active" : "")}>
            Fee Details
          </NavLink>
        </li>
        <li>
          <NavLink to="/student/hostel-management" className={({ isActive }) => (isActive ? "active" : "")}>
            Hostel Details
          </NavLink>
        </li>
        <li>
          <NavLink to="/student/settings" className={({ isActive }) => (isActive ? "active" : "")}>
            Settings
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default StudentSidebar;
