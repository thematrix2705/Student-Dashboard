import React, { useState } from "react";
import BonafideCertificate from "./BonafideCertificate";
import NameChangeForm from "./NameChangeForm";

const RequestDocument = ({ student }) => {
  const [activeForm, setActiveForm] = useState(null);

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>📄 Request Documents</h2>

      <div style={styles.cardContainer}>
        {/* Bonafide Certificate Card */}
        <div style={styles.card} onClick={() => setActiveForm("bonafide")}>
          <span style={styles.icon}>📜</span>
          <h3>Bonafide Certificate</h3>
          <p>Generate a bonafide certificate using your personal details.</p>
          <button style={styles.button}>Generate</button>
        </div>

        {/* Name Change Request Card */}
        <div style={styles.card} onClick={() => setActiveForm("nameChange")}>
          <span style={styles.icon}>📝</span>
          <h3>Name Change Request</h3>
          <p>Submit a request to change your registered name.</p>
          <button style={styles.button}>Request</button>
        </div>
      </div>

      {/* Forms (Displayed based on selection) */}
      {activeForm === "bonafide" && <BonafideCertificate student={student} />}
      {activeForm === "nameChange" && <NameChangeForm />}
    </div>
  );
};

// 💡 Updated styles for a modern UI
const styles = {
  page: {
    textAlign: "center",
    padding: "30px",
    background: "#f8f9fa",
    minHeight: "100vh",
  },
  title: {
    fontSize: "28px",
    color: "#2c3e50",
    marginBottom: "20px",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  card: {
    width: "280px",
    padding: "20px",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
  },
  cardHover: {
    transform: "scale(1.05)",
    boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
  },
  icon: {
    fontSize: "40px",
    display: "block",
    marginBottom: "10px",
  },
  button: {
    padding: "10px 15px",
    marginTop: "10px",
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

export default RequestDocument;
