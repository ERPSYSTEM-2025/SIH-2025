import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setRole }) => {
  const [selectedRole, setSelectedRole] = useState("student");
  const navigate = useNavigate();

  const handleLogin = () => {
    // Save role in state & localStorage
    setRole(selectedRole);
    localStorage.setItem("role", selectedRole);

    // Redirect based on role
    if (selectedRole === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/student/dashboard");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login</h2>
      <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="admin">Admin</option>
      </select>
      <br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
