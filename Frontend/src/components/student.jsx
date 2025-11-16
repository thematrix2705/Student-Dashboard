import React, { useState, useEffect } from "react";
import "./student.css";
import axios from "axios";

const StudentDetail = () => {
  const [showDetails, setShowDetails] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 600);
  const [studentData, setStudentData] = useState(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 600);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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

  useEffect(() => {
    console.log("Fetched studentData:", studentData);
  }, [studentData]);

  return (
    <div>
      {isMobile && (
        <button
          className="toggle-button"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? "Hide Profile" : "Show Profile"}
        </button>
      )}
  
      {(!isMobile || showDetails) && (
        <div className="profile-card">
          {studentData ? (
            <div className="info-block">
              <img
                className="profile-image"
                src={`${studentData.studentPhoto}`}
                alt="student"
              />
              <h2 className="profile-name">
                {`${studentData.firstName} ${studentData.middleName} ${studentData.lastName}`}
              </h2>
              <h2 className="profile-id">{studentData.enrollmentNumber}</h2>
  
              <hr className="divider" />
  
              <div className="info-section">
                <h3 className="info-title">Course</h3>
                <p className="info-value">{studentData.branch || "N/A"}</p>
  
                <h3 className="info-title">DOB</h3>
                <p className="info-value">
                  {studentData.dateOfBirth
                    ? new Date(studentData.dateOfBirth).toLocaleDateString()
                    : "N/A"}
                </p>
  
                <h3 className="info-title">Contact</h3>
                <p className="info-value">{studentData.mobile || "N/A"}</p>
  
                <h3 className="info-title">Email</h3>
                <p className="info-value">{studentData.email || "N/A"}</p>
  
                <h3 className="info-title">Address</h3>
                <p className="info-value">{studentData.permanentAddress || "N/A"}</p>
              </div>
            </div>
          ) : (
            <p>Loading student details...</p>
          )}
        </div>
      )}
    </div>
  );
};

export default StudentDetail;
