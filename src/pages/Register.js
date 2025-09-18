import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/global.css";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    nationality: "",
    contactNumber: "",
    email: "",
    address: "",
    fathersName: "",
    mothersName: "",
    course: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // In a real app, you would make a POST request to your Flask backend.
      // const response = await fetch("http://localhost:5000/api/register", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(formData),
      // });
      //
      // const data = await response.json();
      //
      // if (!response.ok) {
      //   throw new Error(data.message || "Registration failed");
      // }

      // Simulate a successful registration for now
      console.log("Simulating registration:", formData);

      // In a real app, a modal or custom message would be shown here.
      console.log("✅ Registration successful! Please login.");
      
      // Navigate to the login page after a brief delay
      setTimeout(() => {
        navigate("/login");
      }, 1000);
      
    } catch (err) {
      setError(err.message);
      console.error("Registration Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <img src="/logo-stu.png" alt="MBIT Logo" className="auth-logo" />
        <h2 className="auth-title">Student Registration</h2>
        <p className="auth-subtitle">Create your account</p>

        <form onSubmit={handleSubmit} className="auth-form">
          {Object.keys(formData).map((key) => {
            let inputType = "text";
            if (key === "email") inputType = "email";
            if (key === "password") inputType = "password";
            if (key === "dob") inputType = "date";
            if (key === "contactNumber") inputType = "tel";

            return (
              <input
                key={key}
                type={inputType}
                className="auth-input"
                name={key}
                placeholder={key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}
                value={formData[key]}
                onChange={handleChange}
                required
              />
            );
          })}
          
          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-btn" disabled={isLoading}>
            {isLoading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="auth-footer">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;