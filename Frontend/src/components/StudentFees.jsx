import React from 'react';
import './StudentFees.css';

const loggedInEnrollment = 'ENR003'; // simulate logged-in student

const StudentFeesStatus = () => {
  const studentFeesList = [
    {
      name: 'Amit Sharma',
      enrollment: 'ENR001',
      fees: {
        Tuition: true,
        Hostel: false,
        Library: true,
      },
    },
    {
      name: 'Neha Patel',
      enrollment: 'ENR002',
      fees: {
        Tuition: false,
        Hostel: false,
      },
    },
    {
      name: 'Rahul Mehta',
      enrollment: 'ENR003',
      fees: {
        Term_fee: true,
        Duplicate_IDCard: false,
        Exam: false,
        Hostel: true,
      },
    },
  ];

  const student = studentFeesList.find(
    (student) => student.enrollment === loggedInEnrollment
  );

  return (
    <div className="fees-wrapper">
      <div className="fees-container">
        <h2 className="fees-title">Fee Payment Status</h2>

        {student ? (
          <>
            <div className="student-info">
              <h3>{student.name}</h3>
              <p>
                Enrollment No: <strong>{student.enrollment}</strong>
              </p>
            </div>

            <div className="fee-category-grid">
              {Object.entries(student.fees).map(([category, status], idx) => (
                <div
                  key={idx}
                  className={`fee-card ${status ? 'paid' : 'pending'}`}
                >
                  <div className="fee-card-header">
                    <h4>{category}</h4>
                  </div>
                  <div className="fee-status">
                    <span className={status ? 'paid' : 'pending'}>
                      {status ? 'Paid' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="no-data">Student not found.</p>
        )}
      </div>
    </div>
  );
};

export default StudentFeesStatus;
