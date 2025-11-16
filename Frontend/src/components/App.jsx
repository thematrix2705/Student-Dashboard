import React, { useState } from "react";
import * as XLSX from "xlsx";
import axios from "axios";

function App() {
  const [jsonData, setJsonData] = useState([]);
  const [fileName, setFileName] = useState("");

  // When a file is selected
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    const reader = new FileReader();

    reader.onload = (event) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: "array" });

      // Read the first sheet
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];

      // Convert to JSON
      const json = XLSX.utils.sheet_to_json(worksheet);
      setJsonData(json);
    };

    reader.readAsArrayBuffer(file);
  };

  const handleUpload = async () => {
    if (jsonData.length === 0) {
      alert("Please upload and parse an Excel file first.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8001/upload", jsonData);
      alert("✅ Uploaded to MongoDB!");
      console.log("Server Response:", res.data);
    } catch (error) {
      alert("❌ Failed to upload.");
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
     <h2>Excel to MongoDB Uploader</h2>

      <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />
      <p>{fileName && `File Selected: ${fileName}`}</p>

      <button onClick={handleUpload} disabled={jsonData.length === 0}>
        Upload to MongoDB
      </button>

      
    </div>
  );
}

export default App;
