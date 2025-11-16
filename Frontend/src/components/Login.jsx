import React, { useState } from "react";
import './login.css'
import axios from "axios";

const Login = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });

  const validate = () => {
    const errs = {};
    if (!formData.username) errs.username = "Username is required";
    if (!formData.password) errs.password = "Password is required";
    return errs;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:8001/login", formData);
    if (res.status === 200) {
      localStorage.setItem("enrollNo", formData.username);
      window.location.href = "/";
    }
    else {
      window.location.reload();
      localStorage.setItem("res status ", res.status);
      console.log(res.status)

    }
  };

  return (
    <div className="main-container">

      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <h2 className="login-title">Student Login</h2>

          <label className="login-label">Username *</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="login-input"
            placeholder="Enter username"
          />

          <label className="login-label">Password *</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="login-input"
            placeholder="Enter password"
          />

          <button type="submit" className="login-button">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
