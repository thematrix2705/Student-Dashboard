import React, { useState } from "react";

const AttendanceCard = ({ subject, attended, total }) => {
  const [isHovered, setIsHovered] = useState(false);
  const percentage = Math.round((attended / total) * 100);

  return (
    <div
      style={{
        ...styles.card,
        transform: isHovered ? "translateY(-8px)" : "translateY(0)",
        transition: "transform 0.3s ease",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subject Icon with Dynamic Background */}

      <h3 style={styles.title}>{subject}</h3>
      <h2 style={styles.attendance}>{attended}/{total}</h2>

      {/* Dynamic Progress Circle */}
      <div style={styles.progressCircle}>
        <span style={styles.percentage}>{percentage}%</span>
      </div>

      <p style={styles.footer}>Last 24 Hours</p>
    </div>
  );
};

// Styling
const styles = {
  card: {
    width: "200px",
    padding: "20px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    margin: "10px",
    cursor: "pointer",
  },
  iconContainer: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    margin: "0 auto 10px",
  },
  title: {
    fontSize: "16px",
    fontWeight: "bold",
  },
  attendance: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  progressCircle: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    border: "4px solid rgb(25, 56, 89)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "10px auto",
    fontWeight: "bold",
  },
  percentage: {
    fontSize: "14px",
  },
  footer: {
    fontSize: "12px",
    color: "gray",
  },
};

export default AttendanceCard;
