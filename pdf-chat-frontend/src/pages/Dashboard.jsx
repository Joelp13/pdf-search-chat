import { useEffect, useState } from "react";
import "./Dashboard.css";
import uploadWatermark from "../assets/upload-watermark.svg";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [documents, setDocuments] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // =========================
  // FETCH USER DOCUMENTS
  // =========================
  const fetchDocuments = async () => {
    const res = await fetch("http://127.0.0.1:8080/documents", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setDocuments(data.documents || []);
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // =========================
  // UPLOAD PDF
  // =========================
  const handleUpload = async () => {
    if (!file) return alert("Select a PDF first");

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://127.0.0.1:8080/upload-pdf", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (res.ok) {
      setFile(null);
      fetchDocuments();
    } else {
      alert("Upload failed");
    }
  };

  return (
    <div className="dashboard-wrapper">
      <h1 className="dashboard-title">PDF Dashboard</h1>

      <div className="dashboard-grid">
        {/* ================= LEFT: UPLOAD ================= */}
        <div className="dashboard-card upload-card">
          <h3 className="upload-title">Upload PDF</h3>

          <div className="upload-box">
            <img src={uploadWatermark} alt="Upload" />

            <div className="upload-text">
  {file ? (
    <>
      <p className="file-selected">Selected file</p>
      <p className="file-name">{file.name}</p>
      <p className="file-size">
        {(file.size / 1024 / 1024).toFixed(2)} MB
      </p>
    </>
  ) : (
    <>
      Drop your PDF here or <span>Browse</span>
    </>
  )}
</div>


            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          <button
  className="upload-btn"
  onClick={handleUpload}
  disabled={!file}
>
  Upload
</button>
        </div>

        {/* ================= RIGHT: DOCUMENTS ================= */}
        <div className="dashboard-card">
          <h3 className="docs-title">Your Documents</h3>

          <div className="docs-list">
            {documents.length === 0 ? (
              <p className="empty-text">No PDFs uploaded yet</p>
            ) : (
              documents.map((doc) => (
                <div className="doc-item" key={doc.document_id}>
                  <span className="doc-name">{doc.filename}</span>
                  <button
  className="ask-btn"
  onClick={() =>
    navigate(`/ask/${doc.document_id}`, {
      state: { documentName: doc.filename }
    })
  }
>
  Ask Questions
</button>

                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
