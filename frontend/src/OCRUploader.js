import React, { useState } from "react";

export default function OCRUploader() {
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setResults(null);
  };

  const handleUpload = async () => {
    if (files.length === 0) return alert("Please choose at least one PDF file.");

    const formData = new FormData();
    files.forEach((file) => formData.append("pdfs", file));

    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed.");

      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed. Please check if the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 }}>
      <h2>📁 Choose PDF Files to Extract OCR</h2>

      <input
        type="file"
        accept="application/pdf"
        multiple
        onChange={handleFileChange}
      />

      <br /><br />

      {files.length > 0 && (
        <div>
          <ul>
            {files.map((file, index) => (
              <li key={index}>{file.name}</li>
            ))}
          </ul>
          <button
            onClick={handleUpload}
            disabled={loading}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              cursor: "pointer",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            {loading ? "Uploading..." : "Upload & Extract"}
          </button>
        </div>
      )}

      {results && (
        <div style={{ marginTop: 30 }}>
          <h3>OCR Extraction Results:</h3>
          {Object.entries(results).map(([filename, text]) => (
            <div key={filename} style={{ marginBottom: 20 }}>
              <h4>{filename}</h4>
              <pre
                style={{
                  backgroundColor: "#f5f5f5",
                  padding: 10,
                  borderRadius: 5,
                  whiteSpace: "pre-wrap",
                  maxHeight: 300,
                  overflowY: "auto",
                }}
              >
                {text}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
