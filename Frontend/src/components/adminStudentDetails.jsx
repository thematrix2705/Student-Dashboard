import React, { useState, useEffect } from 'react';
import './AdminStudentDetails.css';
import axios from 'axios';

const AdminStudentDetails = () => {
  const [studentData, setStudentData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    branch: '',
    finalYearPassingYear: '',
    isActive: '',
  });

  useEffect(() => {
    async function fetchDetails() {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:8001/fetchData');
        if (response.status === 200) {
          setStudentData(response.data.data);
          console.log("Student Data:", response.data.data);
        } else {
          console.warn("Unexpected status:", response.status);
        }
      } catch (error) {
        console.error("Error fetching details:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter({ ...filter, [name]: value });
  };

  const filteredStudents = Array.isArray(studentData)
    ? studentData.filter((student) => {
        const matchesBranch = !filter.branch || student.branch === filter.branch;
        const matchesYear = !filter.finalYearPassingYear || student.finalYearPassingYear?.toString() === filter.finalYearPassingYear;

        const currentYear = new Date().getFullYear();
        const isActive = student.finalYearPassingYear >= currentYear;
        const matchesActive =
          filter.isActive === ''
            ? true
            : filter.isActive === 'true'
            ? isActive
            : !isActive;

        return matchesBranch && matchesYear && matchesActive;
      })
    : [];

  return (
    <div className="admin-details-container">
      <h2 className="admin-heading">🎓 Student Details</h2>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="filter-group">
          <label>Branch:</label>
          <select name="branch" value={filter.branch} onChange={handleFilterChange}>
            <option value="">All Branches</option>
            <option value="IT">Information Technology</option>
            <option value="CE">Computer Engineering</option>
            <option value="ECE">Electronics and Communication</option>
            <option value="ME">Mechanical Engineering</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Passing Year:</label>
          <select
            name="finalYearPassingYear"
            value={filter.finalYearPassingYear}
            onChange={handleFilterChange}
          >
            <option value="">Passing Year</option>
            <option value="2023">2023</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
            <option value="2026">2026</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Status:</label>
          <select name="isActive" value={filter.isActive} onChange={handleFilterChange}>
            <option value="">All Students</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>
      </div>

      {/* Student List */}
      <div className="student-list-container">
        {loading ? (
          <p className="loading">Loading student data...</p>
        ) : filteredStudents.length > 0 ? (
          <ul className="student-list">
            {filteredStudents.map((student, index) => {
              const fullName = `${student.firstName} ${student.middleName || ''} ${student.lastName}`.trim();
              const currentYear = new Date().getFullYear();
              const isActive = student.finalYearPassingYear >= currentYear;

              return (
                <li key={index} className="student-card">
                  <span className="student-name">{fullName}</span>
                  <span className="student-enrollment">Enrollment: {student.enrollmentNumber}</span>
                  <span className="student-meta">
                    Branch: {student.branch} • Passing Year: {student.finalYearPassingYear}
                  </span>
                  <span className="student-sem">SPI/CGPA: {student.totalMarksOrCGPA}</span>
                  <span className="student-email">Email: {student.email}</span>
                  <span className="student-category">Category: {student.actualCategory}</span>
                  <span className={`student-status ${isActive ? 'active' : 'inactive'}`}>
                    Status: {isActive ? 'Active' : 'Inactive'}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="no-data">No students found for the selected filters.</p>
        )}
      </div>
    </div>
  );
};

export default AdminStudentDetails;
