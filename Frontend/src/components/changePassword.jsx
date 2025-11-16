import React, { useState } from "react";
import './changePassword.css'
const ChangePasswordForm = () => {
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.oldPassword) newErrors.oldPassword = "Old password is required";
    if (!formData.newPassword) newErrors.newPassword = "New password is required";
    if (formData.newPassword && formData.newPassword.length < 6)
      newErrors.newPassword = "Password must be at least 6 characters";
    if (formData.newPassword !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    alert("Password Changed Successfully!");
  };

  return (
    <div className="change-password-container">
      <form className="change-password-form" onSubmit={handleSubmit} noValidate>
        <h2 className="title">Change Password</h2>

        <label className="label">Old Password *</label>
        <input
          type="password"
          name="oldPassword"
          placeholder="Enter old password"
          value={formData.oldPassword}
          onChange={handleChange}
          className="input"
        />
        {errors.oldPassword && <p className="error">{errors.oldPassword}</p>}

        <label className="label">New Password *</label>
        <input
          type="password"
          name="newPassword"
          placeholder="Enter new password"
          value={formData.newPassword}
          onChange={handleChange}
          className="input"
        />
        {errors.newPassword && <p className="error">{errors.newPassword}</p>}

        <label className="label">Confirm Password *</label>
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm new password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="input"
        />
        {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}

        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default ChangePasswordForm;