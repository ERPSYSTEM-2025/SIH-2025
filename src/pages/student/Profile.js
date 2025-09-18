import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../../styles/student.css";

export default function StudentProfile() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    // This is where you would fetch data from your Flask backend
    // For now, we'll use a placeholder
    const fetchProfileData = async () => {
      // Example API call:
      // const response = await fetch("http://localhost:5000/api/student/profile");
      // const data = await response.json();
      // setProfileData(data);
      
      const mockData = {
        name: "John Doe",
        course: "B.Tech Computer Science",
        email: "john@student.edu",
        phone: "+91-9876543210",
        admissionDate: "2023-08-10"
      };
      setProfileData(mockData);
    };

    fetchProfileData();
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (!profileData) {
    return <div>Loading profile...</div>;
  }

  return (
    <div className={`d-flex ${isSidebarOpen ? "" : "toggled"}`} id="wrapper">
      {/* Sidebar */}
      <div className="border-end" id="sidebar-wrapper">
        <div className="sidebar-heading text-center py-4 fs-4 fw-bold text-uppercase border-bottom">
          Student Portal
        </div>
        <div className="list-group list-group-flush my-3">
          <Link to="/student/dashboard" className="list-group-item list-group-item-action">
            <i className="fas fa-home me-2"></i>Dashboard
          </Link>
          <Link to="/student/profile" className="list-group-item list-group-item-action active">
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
              <span className="fw-bold">Welcome, {profileData.name}</span>
            </div>
          </div>
        </nav>

        <div className="container-fluid py-4">
          <h2 className="mb-4">Profile</h2>
          <div className="card p-4">
            <div className="row">
              <div className="col-md-4 text-center">
                <i className="fas fa-user-circle fa-6x text-primary"></i>
                <h5 className="mt-3">{profileData.name}</h5>
                <p>{profileData.course}</p>
              </div>
              <div className="col-md-8">
                <h5 className="mb-3">Details</h5>
                <p><strong>Email:</strong> {profileData.email}</p>
                <p><strong>Phone:</strong> {profileData.phone}</p>
                <p><strong>Admission Date:</strong> {profileData.admissionDate}</p>
                <button className="btn btn-info text-white">
                  <i className="fas fa-edit me-2"></i>Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}