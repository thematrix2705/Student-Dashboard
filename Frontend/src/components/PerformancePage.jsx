import React, { useEffect, useState } from "react";
import axios from "axios";
const PerformancePage = () => {
  const [studentData, setStudentData] = useState(null);

  useEffect(() => {
    async function fetchDetails() {
      try {
        const enrollNo = localStorage.getItem("enrollNo");

        const response = await axios.post("http://localhost:8001/fetchData", {
          enrollNo: enrollNo,
        });

        if (response.status === 200) {
          setStudentData(response.data.data);
        } else {
          localStorage.setItem("status", response.status);
        }

        console.log("Login response:", response.data);
      } catch (error) {
        console.error("Error fetching details:", error);
      }
    }

    fetchDetails();
  }, []);



  const performanceData = [
    { semester: "Semester 1", spi: 8.2, cpi: 8.2, cgpa: "-", midsem: 78, backlog: 0, kt: "No" },
    { semester: "Semester 2", spi: 8.5, cpi: 8.3, cgpa: "-", midsem: 85, backlog: 1, kt: "Yes" },
    { semester: "Semester 3", spi: 4.7, cpi: 5.4, cgpa: "-", midsem: 68, backlog: 0, kt: "No" },
    { semester: "Semester 4", spi: 9.0, cpi: 8.6, cgpa: "-", midsem: 92, backlog: 0, kt: "No" },
    { semester: "Semester 5", spi: 7.8, cpi: 8.2, cgpa: 8.2, midsem: 80, backlog: 2, kt: "Yes" },
    { semester: "Semester 6", spi: 5.0, cpi: 5.3, cgpa: 5.25, midsem: 55, backlog: 1, kt: "Yes" },
    { semester: "Semester 7", spi: 7.5, cpi: 8.1, cgpa: 8.2, midsem: 82, backlog: 0, kt: "No" },
    { semester: "Semester 8", spi: 2.2, cpi: 2.2, cgpa: 2.3, midsem: 29, backlog: 0, kt: "No" },
  ];  

  if (!studentData) return <p style={{ textAlign: "center", fontSize: "18px" }}>Loading...</p>;

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>📊 studentData Performance Dashboard</h1>

      {/* Personal Info */}
      <div style={styles.infoBox}>
        <h2 style={styles.sectionTitle}>🧑 Personal Information</h2>
        <div style={styles.infoGrid}>
          <p><strong>Name:</strong> {studentData.title} {studentData.firstName} {studentData.lastName}</p>
          <p><strong>Enrollment No:</strong> {studentData.enrollmentNumber}</p>
          <p><strong>Branch:</strong> {studentData.branch}</p>
          <p><strong>DOB:</strong> {studentData.dateOfBirth}</p>
          <p><strong>Email:</strong> {studentData.email}</p>
          <p><strong>Mobile:</strong> {studentData.mobile}</p>
          <p><strong>Blood Group:</strong> {studentData.bloodGroup}</p>
          <p><strong>Father's Name:</strong> {studentData.fatherName}</p>
          <p><strong>Mother's Name:</strong> {studentData.motherName}</p>
        </div>
      </div>

      {/* Academic Performance */}
      <div>
        <h2 style={styles.sectionTitle}>📚 Academic Performance</h2>
        <div style={styles.cardGrid}>
          {performanceData.map((item, index) => {
            const percentage = Math.round(item.midsem);

            return (
              <div key={index} style={styles.card}>
                <h3 style={styles.semesterTitle}>{item.semester}</h3>
                <div
                  style={{
                    ...styles.circle,
                    borderColor:
                      percentage >= 75
                        ? "#27ae60"
                        : percentage >= 50
                        ? "#e67e22"
                        : "#c0392b",
                  }}
                >
                  <span>{percentage}%</span>
                </div>
                <p><strong>SPI:</strong> {item.spi}</p>
                <p><strong>CPI:</strong> {item.cpi}</p>
                {index >= 4 && <p><strong>CGPA:</strong> {item.cgpa}</p>}
                <p><strong>Mid Sem:</strong> {item.midsem}</p>
                <p><strong>Backlog:</strong> {item.backlog}</p>
                <p><strong>KT:</strong> {item.kt}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    padding: "40px 20px",
    background: "#f2f6fc",
    fontFamily: "Segoe UI, sans-serif",
    color: "#333",
  },
  title: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "30px",
    color: "#2c3e50",
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: "24px",
    color: "#34495e",
    marginBottom: "15px",
  },
  infoBox: {
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    margin: "0 auto 40px auto",
    maxWidth: "800px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
    fontSize: "16px",
  },
  cardGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px",
  },
  card: {
    width: "220px",
    background: "#fff",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  semesterTitle: {
    fontSize: "18px",
    marginBottom: "10px",
    color: "#2980b9",
  },
  circle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    border: "6px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "10px auto 15px",
    fontWeight: "bold",
    fontSize: "18px",
  },
};

export default PerformancePage;
