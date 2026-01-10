import React, { useState } from "react";
import { uploadPDF, UploadResponse } from "../services/api";

interface UploadFormProps {
  onUploadSuccess: () => void; // Callback to refresh invoice table
}

const UploadForm: React.FC<UploadFormProps> = ({ onUploadSuccess }) => {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return setMessage("Please select a file first.");

    try {
      const res: UploadResponse = await uploadPDF(file);
      setMessage(res.message || "Upload successful!");
      onUploadSuccess(); // Refresh invoice table
    } catch (err: any) {
      console.error(err);
      setMessage("Upload failed! " + (err.response?.data || err.message));
    }
  };

  return (
    <div className="card" style={{ padding: "20px", marginBottom: "20px" }}>
      <h2>Upload PDF</h2>
      <input type="file" onChange={handleFileChange} accept=".pdf" />
      <button onClick={handleUpload} style={{ marginLeft: "10px" }}>
        Upload
      </button>
      <p>{message}</p>
    </div>
  );
};

export default UploadForm;
