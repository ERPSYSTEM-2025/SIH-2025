import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../../styles/student.css";

export default function Examination() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [examResults, setExamResults] = useState([]);

  useEffect(() => {
    // This is where you would fetch data from your Flask backend
    // For now, we'll use a placeholder
    const fetchExamResults = async () => {
      // Example API call:
      // const response = await fetch("http://localhost:5000/api/student/examinations");
      // const data = await response.json();
      // setExamResults(data);

      const mockData = [
        { id: 1, exam: "Mid-Semester 2024", date: "2024-05-10", status: "Pass" },
        { id: 2, exam: "Final Exams 2023", date: "2023-12-20", status: "Awaiting" }
      ];
      setExamResults(mockData);
    };

    fetchExamResults();
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={`d-flex ${isSidebarOpen ? "" : "toggled"}`}>
      {/* Sidebar */}
      <div className="border-end" id="sidebar-wrapper">
        <div className="sidebar-heading text-center py-4 fs-4 fw-bold text-uppercase border-bottom">
          Student Portal
        </div>
        <div className="list-group list-group-flush my-3">
          <Link to="/student/dashboard" className="list-group-item list-group-item-action">
            <i className="fas fa-home me-2"></i>Dashboard
          </Link>
          <Link to="/student/profile" className="list-group-item list-group-item-action">
            <i className="fas fa-user me-2"></i>Profile
          </Link>
          <Link to="/student/admission" className="list-group-item list-group-item-action">
            <i className="fas fa-book me-2"></i>Admission
          </Link>
          <Link to="/student/fee" className="list-group-item list-group-item-action">
            <i className="fas fa-money-bill-wave me-2"></i>Fee
          </Link>
          <Link to="/student/hostel" className="list-group-item list-group-item-action">
            <i className="fas fa-building me-2"></i>Hostel
          </Link>
          <Link to="/student/examination" className="list-group-item list-group-item-action active">
            <i className="fas fa-pencil-alt me-2"></i>Examination
          </Link>
          <Link to="/student/notifications" className="list-group-item list-group-item-action">
            <i className="fas fa-bell me-2"></i>Notifications
          </Link>
        </div>
      </div>

      {/* Page Content */}
      <div id="page-content-wrapper">
        <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
          <div className="container-fluid">
            <button className="btn btn-primary" onClick={toggleSidebar}>
              <i className="fas fa-bars"></i>
            </button>
            <div className="d-flex ms-auto">
              <span className="fw-bold">Welcome, Student</span>
            </div>
          </div>
        </nav>

        <div className="container-fluid py-4">
          <h2 className="mb-4">Examination Results</h2>
          <div className="card p-4">
            <h5 className="card-title">Latest Results</h5>
            <table className="table table-striped mt-3">
              <thead>
                <tr>
                  <th>Exam</th>
                  <th>Date</th>
                  <th>Result</th>
                </tr>
              </thead>
              <tbody>
                {/* Dynamically render exam results from state */}
                {examResults.map(result => (
                  <tr key={result.id}>
                    <td>{result.exam}</td>
                    <td>{result.date}</td>
                    <td>
                      <span className={`badge bg-${result.status === 'Pass' ? 'success' : 'warning'}`}>
                        {result.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}