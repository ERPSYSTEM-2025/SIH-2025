import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Import all page components
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Logout from "./pages/Logout";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import FeeManagement from "./pages/admin/FeeManagement";
import ManageFaculty from "./pages/admin/ManageFaculty";
import ManageStudents from "./pages/admin/ManageStudents";
import AdminNotifications from "./pages/admin/Notifications";
import AdminSettings from "./pages/admin/Settings";
import ExamResults from "./pages/admin/ExamResults";
import HostelManagement from "./pages/admin/HostelManagement";

// Student Pages
import StudentDashboard from "./pages/student/Dashboard";
import StudentProfile from "./pages/student/Profile";
import StudentAdmission from "./pages/student/Admission";
import StudentFee from "./pages/student/Fee";
import StudentHostel from "./pages/student/Hostel";
import StudentExamination from "./pages/student/Examination";
import StudentNotifications from "./pages/student/Notification";
import StudentSettings from "./pages/student/StudentSettings";

function App() {
  // Simulates a user's logged-in state and role.
  // In a real application, you'd get this from a context provider after login.
  const [user, setUser] = useState(null); // Set to { role: 'admin' } or { role: 'student' } to test

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={user && user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} />
        <Route path="/admin/fee-management" element={user && user.role === 'admin' ? <FeeManagement /> : <Navigate to="/login" />} />
        <Route path="/admin/manage-faculty" element={user && user.role === 'admin' ? <ManageFaculty /> : <Navigate to="/login" />} />
        <Route path="/admin/manage-students" element={user && user.role === 'admin' ? <ManageStudents /> : <Navigate to="/login" />} />
        <Route path="/admin/notifications" element={user && user.role === 'admin' ? <AdminNotifications /> : <Navigate to="/login" />} />
        <Route path="/admin/settings" element={user && user.role === 'admin' ? <AdminSettings /> : <Navigate to="/login" />} />
        <Route path="/admin/exam-results" element={user && user.role === 'admin' ? <ExamResults /> : <Navigate to="/login" />} />
        <Route path="/admin/hostel-management" element={user && user.role === 'admin' ? <HostelManagement /> : <Navigate to="/login" />} />

        {/* Student Routes */}
        <Route path="/student/dashboard" element={user && user.role === 'student' ? <StudentDashboard /> : <Navigate to="/login" />} />
        <Route path="/student/profile" element={user && user.role === 'student' ? <StudentProfile /> : <Navigate to="/login" />} />
        <Route path="/student/admission" element={user && user.role === 'student' ? <StudentAdmission /> : <Navigate to="/login" />} />
        <Route path="/student/fee" element={user && user.role === 'student' ? <StudentFee /> : <Navigate to="/login" />} />
        <Route path="/student/hostel" element={user && user.role === 'student' ? <StudentHostel /> : <Navigate to="/login" />} />
        <Route path="/student/examination" element={user && user.role === 'student' ? <StudentExamination /> : <Navigate to="/login" />} />
        <Route path="/student/notifications" element={user && user.role === 'student' ? <StudentNotifications /> : <Navigate to="/login" />} />
        <Route path="/student/settings" element={user && user.role === 'student' ? <StudentSettings /> : <Navigate to="/login" />} />
        <Route path="/logout" element={<Logout />} />

        {/* Catch-all route to handle redirects based on login status */}
        <Route
          path="*"
          element={
            user ? (
              <Navigate to={`/${user.role}/dashboard`} replace />
            ) : (
              <Navigate to="/register" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;