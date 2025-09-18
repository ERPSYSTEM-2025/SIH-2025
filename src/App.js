import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Student Pages
import StudentDashboard from "./pages/student/Dashboard";
import StudentProfile from "./pages/student/Profile";
import StudentFeeManagement from "./pages/student/FeeManagement";
import StudentHostelManagement from "./pages/student/HostelManagement";
import StudentExamResults from "./pages/student/ExamResults";
//import StudentNotifications from "./pages/student/Notifications";
//import StudentSettings from "./pages/student/Settings";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageFaculty from "./pages/admin/ManageFaculty";
import AdminFeeManagement from "./pages/admin/FeeManagement";
import AdminHostelManagement from "./pages/admin/HostelManagement";
import AdminExamResults from "./pages/admin/ExamResults";
import AdminNotifications from "./pages/admin/Notifications";
import AdminSettings from "./pages/admin/Settings";

// Other
import Login from "./pages/Login";

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Student Routes */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/profile"
        element={
          <ProtectedRoute role="student">
            <StudentProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/fee-management"
        element={
          <ProtectedRoute role="student">
            <StudentFeeManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/hostel-management"
        element={
          <ProtectedRoute role="student">
            <StudentHostelManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/exam-results"
        element={
          <ProtectedRoute role="student">
            <StudentExamResults />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/notifications"
        element={
          <ProtectedRoute role="student">
            <StudentNotifications />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/settings"
        element={
          <ProtectedRoute role="student">
            <StudentSettings />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/manage-students"
        element={
          <ProtectedRoute role="admin">
            <ManageStudents />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/manage-faculty"
        element={
          <ProtectedRoute role="admin">
            <ManageFaculty />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/fee-management"
        element={
          <ProtectedRoute role="admin">
            <AdminFeeManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/hostel-management"
        element={
          <ProtectedRoute role="admin">
            <AdminHostelManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/exam-results"
        element={
          <ProtectedRoute role="admin">
            <AdminExamResults />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/notifications"
        element={
          <ProtectedRoute role="admin">
            <AdminNotifications />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute role="admin">
            <AdminSettings />
          </ProtectedRoute>
        }
      />

      {/* Default Redirect */}
      <Route
        path="*"
        element={
          user ? (
            <Navigate to={`/${user.role}/dashboard`} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
