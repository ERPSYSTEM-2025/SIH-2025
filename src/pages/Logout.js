import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/global.css";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // In a real application, you would make a POST request to your Flask backend
      // to invalidate the user's session or token.
      // Example API call:
      // await fetch("http://localhost:5000/api/logout", {
      //   method: "POST",
      //   headers: { 
      //     "Content-Type": "application/json",
      //     "Authorization": `Bearer ${localStorage.getItem('token')}` // Send the token
      //   },
      // });

      // After successful server-side logout, clear the client-side data
      localStorage.removeItem("auth");
      localStorage.removeItem("user");
      // You should also clear any state from a global state management system (e.g., Zustand or Context).

      // Redirect back to login
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      // Even if the logout fails on the server, we should still clear the client-side data for security
      localStorage.removeItem("auth");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <button className="logout-btn" onClick={handleLogout}>
      🚪 Logout
    </button>
  );
};

export default Logout;