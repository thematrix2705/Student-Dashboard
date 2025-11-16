import React, { useState } from "react";
import * as XLSX from "xlsx";
import axios from "axios";

const AdminDashboard = () => {
    const [announcement, setAnnouncement] = useState("");
    const [jsonData, setJsonData] = useState({
        studentData: [],
        midSemResults: [],
        attendance: [],
    });
    const [fileName, setFileName] = useState({
        studentData: "",
        midSemResults: "",
        attendance: "",
    });

    const handleFileUpload = (e, key) => {
        const file = e.target.files[0];
        if (!file) return;

        setFileName((prev) => ({ ...prev, [key]: file.name }));

        const reader = new FileReader();

        reader.onload = (event) => {
            const data = new Uint8Array(event.target.result);
            const workbook = XLSX.read(data, { type: "array" });
            const worksheet = workbook.Sheets[workbook.SheetNames[0]];
            const json = XLSX.utils.sheet_to_json(worksheet);
            setJsonData((prev) => ({ ...prev, [key]: json }));
        };

        reader.readAsArrayBuffer(file);
    };

    const uploadStudentData = async () => {
        if (jsonData.studentData.length === 0) {
            alert("Please upload Student Data first.");
            return;
        }

        try {
            const res = await axios.post("http://localhost:8001/upload", jsonData.studentData);
            alert("✅ Student Data uploaded!");
            console.log(res.data);
        } catch (error) {
            alert("❌ Failed to upload Student Data.");
            console.error(error);
        }
    };

    const uploadMidSemResults = async () => {
        if (jsonData.midSemResults.length === 0) {
            alert("Please upload Mid-Sem Results first.");
            return;
        }

        try {
            const res = await axios.post("http://localhost:8001/upload/examresult", jsonData.midSemResults);
            alert("✅ Mid-Sem Results uploaded!");
            console.log(res.data);
        } catch (error) {
            alert("❌ Failed to upload Mid-Sem Results.");
            console.error(error);
        }
    };

    const uploadAttendance = async () => {
        if (jsonData.attendance.length === 0) {
            alert("Please upload Attendance first.");
            return;
        }

        try {
            const res = await axios.post("http://localhost:8001/upload/attendance", jsonData.attendance);
            alert("✅ Attendance uploaded!");
            console.log(res.data);
        } catch (error) {
            alert("❌ Failed to upload Attendance.");
            console.error(error);
        }
    };

   

    const handleAnnouncement = async () => {
        if (!announcement.trim()) return;

        try {
            const res = await axios.post("http://localhost:8001/upload/announcement", {
                title: "New Announcement",
                message: announcement.trim(),
            });
            alert("✅ Announcement posted!");
            console.log(res.data);
            setAnnouncement(""); // Clear input on success
        } catch (error) {
            alert("❌ Failed to post announcement.");
            console.error(error);
        }
    };
    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>📊 Admin Dashboard</h2>

            {/* Student Data Upload */}
            <div style={styles.card}>
                <h3>Student Data</h3>
                <p>Upload Excel file of students.</p>
                <div style={styles.uploadGroup}>
                    <label style={styles.fileLabel}>
                        <input
                            type="file"
                            accept=".xlsx, .xls"
                            onChange={(e) => handleFileUpload(e, "studentData")}
                            hidden
                        />
                        {fileName.studentData || "Choose File"}
                    </label>
                    <button style={styles.fileLabel} onClick={uploadStudentData}>
                        Submit
                    </button>
                </div>
            </div>

            {/* Mid-Sem Results Upload */}
            <div style={styles.card}>
                <h3>Exam Results</h3>
                <p>Upload result file (.xlsx or .xls).</p>
                <div style={styles.uploadGroup}>
                    <label style={styles.fileLabel}>
                        <input
                            type="file"
                            accept=".xlsx, .xls"
                            onChange={(e) => handleFileUpload(e, "midSemResults")}
                            hidden
                        />
                        {fileName.midSemResults || "Choose File"}
                    </label>
                    <button style={styles.fileLabel} onClick={uploadMidSemResults}>
                        Submit
                    </button>
                </div>
            </div>

            {/* Attendance Upload */}
            <div style={styles.card}>
                <h3>Attendance</h3>
                <p>Upload attendance file (.xlsx or .xls).</p>
                <div style={styles.uploadGroup}>
                    <label style={styles.fileLabel}>
                        <input
                            type="file"
                            accept=".xlsx, .xls"
                            onChange={(e) => handleFileUpload(e, "attendance")}
                            hidden
                        />
                        {fileName.attendance || "Choose File"}
                    </label>
                    <button style={styles.fileLabel} onClick={uploadAttendance}>
                        Submit
                    </button>
                </div>
            </div>

            {/* Announcement */}
            <div style={styles.card}>
                <h3>📢 Announcement</h3>
                <textarea
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    placeholder="Type announcement..."
                    rows={4}
                    style={styles.textarea}
                />
                <button onClick={handleAnnouncement} style={styles.button}>
                    Post Announcement
                </button>
            </div>
        </div>
    );
};

const styles = {
    container: {
        padding: "40px 20px",
        maxWidth: "600px",
        margin: "auto",
        background: "#f4f6f8",
        minHeight: "100vh",
    },
    heading: {
        fontSize: "28px",
        textAlign: "center",
        marginBottom: "30px",
        color: "#2c3e50",
    },
    card: {
        background: "#ffffff",
        padding: "20px",
        marginBottom: "25px",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
    uploadGroup: {
        display: "flex",
        gap: "10px",
        marginTop: "10px",
        flexWrap: "wrap",
    },
    fileLabel: {
        display: "inline-block",
        padding: "10px 15px",
        backgroundColor: "#313552",
        color: "#fff",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "500",
    },
    textarea: {
        width: "100%",
        marginTop: "10px",
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        resize: "none",
        fontFamily: "inherit",
    },
    button: {
        marginTop: "10px",
        backgroundColor: "#313552",
        color: "white",
        padding: "10px 16px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "bold",
    },
};

export default AdminDashboard;