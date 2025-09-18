import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../../styles/student.css";

export default function Fee() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [feeRecords, setFeeRecords] = useState([]);

  useEffect(() => {
    // This is where you would fetch data from your Flask backend
    // For now, we'll use a placeholder
    const fetchFeeData = async () => {
      // Example API call:
      // const response = await fetch("http://localhost:5000/api/student/fees");
      // const data = await response.json();
      // setFeeRecords(data);
      
      const mockData = [
        { id: "FEE202401", amount: "₹50,000", date: "2024-08-15", status: "Paid" },
        { id: "FEE202402", amount: "₹45,000", date: "2025-01-10", status: "Pending" }
      ];
      setFeeRecords(mockData);
    };

    fetchFeeData();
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
          <Link to="/student/fee" className="list-group-item list-group-item-action active">
            <i className="fas fa-money-bill-wave me-2"></i>Fee
          </Link>
          <Link to="/student/hostel" className="list-group-item list-group-item-action">
            <i className="fas fa-building me-2"></i>Hostel
          </Link>
          <Link to="/student/examination" className="list-group-item list-group-item-action">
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
          <h2 className="mb-4">Fee Management</h2>
          <div className="card p-4">
            <h5 className="card-title">Payment Records</h5>
            <table className="table table-striped mt-3">
              <thead>
                <tr>
                  <th>Receipt No</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {/* Dynamically render fee records from state */}
                {feeRecords.map(record => (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    <td>{record.amount}</td>
                    <td>{record.date}</td>
                    <td>
                      <span className={`badge bg-${record.status === 'Paid' ? 'success' : 'danger'}`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="btn btn-primary mt-3">
              <i className="fas fa-credit-card me-2"></i>Pay Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}