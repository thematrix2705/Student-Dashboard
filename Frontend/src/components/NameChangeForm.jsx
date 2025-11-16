import React, { useState } from "react";

const NameChangeForm = () => {
  const [newName, setNewName] = useState("");
  const [reason, setReason] = useState("");
  const [document, setDocument] = useState(null);

  const handleFileChange = (e) => {
    setDocument(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!document) {
      alert("Please upload the original document.");
      return;
    }

    alert(`Request submitted for Name Change to: ${newName}`);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>🔄 Request Name Change</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* New Name Input */}
          <label style={styles.label}>New Name:</label>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Enter your new name"
            required
            style={styles.input}
          />

          {/* Reason for Change */}
          <label style={styles.label}>Reason for Change:</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Explain why you want to change your name"
            required
            style={styles.textarea}
          />

          {/* File Upload Field */}
          <label style={styles.label}>Upload Original Document (PDF/JPG/PNG):</label>
          <input
            type="file"
            accept=".pdf,.jpg,.png"
            onChange={handleFileChange}
            required
            style={styles.fileInput}
          />

          {/* Submit Button */}
          <button type="submit" style={styles.button}>✅ Submit Request</button>
        </form>
      </div>
    </div>
  );
};

// 💡 Improved Styles for Modern UI
const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#f8f9fa",
  },
  container: {
    width: "400px",
    padding: "25px",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    fontSize: "22px",
    color: "#2c3e50",
    marginBottom: "15px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  label: {
    fontSize: "16px",
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginBottom: "5px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    border: "1px solid #ced4da",
    borderRadius: "6px",
    fontSize: "16px",
  },
  textarea: {
    width: "100%",
    height: "80px",
    padding: "10px",
    border: "1px solid #ced4da",
    borderRadius: "6px",
    fontSize: "16px",
    resize: "none",
    marginBottom: "15px",
  },
  fileInput: {
    width: "100%",
    padding: "8px",
    border: "1px solid #ced4da",
    borderRadius: "6px",
    fontSize: "16px",
    marginBottom: "15px",
  },
  button: {
    padding: "12px",
    width: "100%",
    border: "none",
    borderRadius: "6px",
    background: "#313552",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background 0.3s ease",
  },
  buttonHover: {
    background: "#0056b3",
  },
};

export default NameChangeForm;
