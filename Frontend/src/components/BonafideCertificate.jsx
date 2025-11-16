import React, { useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const BonafideCertificate = ({ student }) => {
  // State for additional fields
  const [semester, setSemester] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [purpose, setPurpose] = useState("Bus/Railway pass");

  // Function to generate PDF
  const generatePDF = () => {
    const input = document.getElementById("bonafide-content");

    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      pdf.addImage(imgData, "PNG", 10, 10, 190, 0);
      pdf.save(`Bonafide_Certificate_${student.enrollmentNumber}.pdf`);
    });
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>📜 Bonafide Certificate Request</h2>

        <div id="bonafide-content" style={styles.certificate}>
          <h3 style={styles.collegeName}>Government Engineering College, Bhavnagar</h3>
          <p style={styles.info}><strong>Name:</strong> {student.title} {student.firstName} {student.lastName}</p>
          <p style={styles.info}><strong>Enrollment No:</strong> {student.enrollmentNumber}</p>
          <p style={styles.info}><strong>Branch:</strong> {student.branch}</p>

          {/* Manual Inputs */}
          <label style={styles.label}>Semester:</label>
          <input type="text" value={semester} onChange={(e) => setSemester(e.target.value)} style={styles.input} />

          <label style={styles.label}>Academic Year:</label>
          <input type="text" value={academicYear} onChange={(e) => setAcademicYear(e.target.value)} style={styles.input} />

          <label style={styles.label}>Purpose:</label>
          <select value={purpose} onChange={(e) => setPurpose(e.target.value)} style={styles.select}>
            <option>Bus/Railway pass</option>
            <option>Scholarship</option>
            <option>Hostel admission</option>
            <option>Other</option>
          </select>

          <p style={styles.info}><strong>Purpose:</strong> {purpose}</p>
          <p style={styles.footerText}>The institute is affiliated to Gujarat Technological University.</p>

          <p style={styles.signature}> Principal</p>
        </div>

        <button style={styles.button} onClick={generatePDF}>Generate Bonafide Certificate</button>
      </div>
    </div>
  );
};

// 💡 Modernized UI Styles
const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#f8f9fa",
  },
  container: {
    width: "500px",
    padding: "25px",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    fontSize: "24px",
    color: "#2c3e50",
    marginBottom: "15px",
  },
  certificate: {
    background: "#ffffff",
    padding: "20px",
    border: "2px solid #313552",
    borderRadius: "10px",
    textAlign: "left",
    fontSize: "16px",
  },
  collegeName: {
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "bold",
    color: "#000000",
    marginBottom: "10px",
  },
  info: {
    margin: "5px 0",
    fontSize: "16px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "bold",
    marginTop: "10px",
    display: "block",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    border: "1px solid #ced4da",
    borderRadius: "6px",
    fontSize: "16px",
  },
  select: {
    width: "100%",
    padding: "8px",
    border: "1px solid #ced4da",
    borderRadius: "6px",
    fontSize: "16px",
    marginBottom: "15px",
  },
  footerText: {
    fontSize: "14px",
    marginTop: "10px",
    color: "#555",
  },
  signature: {
    textAlign: "right",
    fontSize: "18px",
    fontWeight: "bold",
    marginTop: "20px",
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

export default BonafideCertificate;
