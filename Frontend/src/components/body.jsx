import StudentDashboard from './student';
import AttendanceCard from './attendancecard';
import AnnouncementCard from './announcementcard';
import './Dashboard.css';
import './body.css';

export default function Body() {

  const subjects = [
    { subject: "Network Security", attended: 25, total: 27, color: "#3498db" },
    { subject: "Data Structures", attended: 20, total: 30, color: "#e74c3c" },
    { subject: "Operating Systems", attended: 18, total: 25, color: "#2ecc71" },
    { subject: "Web Development", attended: 22, total: 28, color: "#f39c12" },
    { subject: "Machine Learning", attended: 24, total: 30, color: "#9b59b6" },
    { subject: "Database Management", attended: 26, total: 32, color: "#1abc9c" },
  ];

  const announcements = [
    { title: "Academic", description: "Summer training internship with Live Projects.", time: "2 Minutes Ago" },
    { title: "Co-Curricular", description: "Global internship opportunity by Student organization.", time: "10 Minutes Ago" },
    { title: "Examination", description: "Instructions for Mid Term Examination.", time: "Yesterday" },
  ];

  const styles = {
    cardContainer: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "20px",
      padding: "20px",
    },
    announcementContainer: {
      padding: "20px",
      textAlign: "center",
    },
    announcementBox: {
      background: "#f5f5f5",
      padding: "15px",
      borderRadius: "10px",
      width: "100%",
      margin: "0 auto",
    },
  };

  return (
    <div className="body">
      <StudentDashboard />


      <div style={styles.cardContainer}>
        {subjects.map((sub, index) => (
          <AttendanceCard
            key={index}
            subject={sub.subject}
            attended={sub.attended}
            total={sub.total}
            color={sub.color}
          />
        ))}
      </div>

      <div style={styles.announcementContainer}>
        <h2>Announcements</h2>
        <div style={styles.announcementBox}>
          {announcements.map((item, index) => (
            <AnnouncementCard
              key={index}
              title={item.title}
              description={item.description}
              time={item.time}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
