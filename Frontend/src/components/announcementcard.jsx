import React from "react";

const AnnouncementCard = ({ title, description, time }) => {
  return (
  
    <div style={styles.card}>
      <p>
        <strong>{title}: </strong>{description}
      </p>
      <p style={styles.time}>{time}</p>
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    width: "100%", // ✅ Full width of parent
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    marginBottom: "10px",
    boxSizing: "border-box", // Optional: ensures padding doesn't overflow
  },
  time: {
    fontSize: "12px",
    color: "gray",
    marginTop: "5px",
  },
};

export default AnnouncementCard;
