import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./UploadPDF.css";

function UploadPDF() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [pdfText, setPdfText] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

  // Validate PDF
  const validateFile = (selectedFile) => {
    setError("");
    setMessage("");

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Only PDF files are allowed.");
      setFile(null);
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("File size must be less than 10 MB.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
  };

  // File selection
  const handleFileChange = (e) => {
    validateFile(e.target.files[0]);
  };

  // Drag events
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);

    const droppedFile = e.dataTransfer.files[0];
    validateFile(droppedFile);
  };

  // Remove file
  const removeFile = () => {
    setFile(null);
    setPdfText("");
    setMessage("");
    setError("");
  };

  // Upload PDF
  const handleUpload = async () => {
    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const formData = new FormData();
      formData.append("pdf", file);

      const res = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setPdfText(res.data.text || "");

      setMessage("PDF uploaded and processed successfully!");

    } catch (error) {
      console.error(error);
      setError(
        error.response?.data?.message ||
          "PDF upload failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Generate Summary
  const generateSummary = async () => {
    if (!pdfText) {
      setError("Please upload and process the PDF first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await axios.post(
        "http://localhost:5000/api/summary",
        {
          text: pdfText,
        }
      );

      navigate("/summary", {
        state: {
          summary: res.data.summary,
        },
      });

    } catch (error) {
      console.error(error);
      setError("Summary generation failed.");
    } finally {
      setLoading(false);
    }
  };

  // Generate Quiz
  const generateQuiz = async () => {
    if (!pdfText) {
      setError("Please upload and process the PDF first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await axios.post(
        "http://localhost:5000/api/quiz",
        {
          text: pdfText,
        }
      );

      navigate("/quiz", {
        state: {
          quiz: res.data.quiz,
        },
      });

    } catch (error) {
      console.error(error);
      setError("Quiz generation failed.");
    } finally {
      setLoading(false);
    }
  };

  // Chat with PDF
  const openChat = () => {
    if (!pdfText) {
      setError("Please upload and process the PDF first.");
      return;
    }

    navigate("/chat", {
      state: {
        pdfText,
      },
    });
  };

  return (
    <div className="upload-page">

      {/* Header */}
      <div className="upload-header">
        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Dashboard
        </button>

        <div>
          <p className="upload-label">AI STUDY ASSISTANT</p>
          <h1>Upload Study Material</h1>
          <p>
            Upload your PDF and let AI help you learn smarter.
          </p>
        </div>
      </div>


      {/* Main Card */}
      <div className="upload-container">

        {/* Upload Area */}
        <div
          className={`drop-zone ${dragActive ? "drag-active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >

          <div className="upload-icon">
            📤
          </div>

          <h2>Drag & Drop your PDF here</h2>

          <p>
            or click the button below to browse your files
          </p>

          <label className="browse-btn">
            📁 Browse PDF
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              hidden
            />
          </label>

          <span className="file-info">
            PDF files only • Maximum size 10 MB
          </span>

        </div>


        {/* Error */}
        {error && (
          <div className="message error-message">
            ❌ {error}
          </div>
        )}


        {/* Success */}
        {message && (
          <div className="message success-message">
            ✅ {message}
          </div>
        )}


        {/* Selected File */}
        {file && (
          <div className="selected-file">

            <div className="file-left">

              <div className="pdf-icon">
                📄
              </div>

              <div className="file-details">
                <strong>{file.name}</strong>

                <span>
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>

            </div>

            <button
              className="remove-btn"
              onClick={removeFile}
              title="Remove file"
            >
              ✕
            </button>

          </div>
        )}


        {/* Upload Button */}
        <button
          className="upload-btn"
          onClick={handleUpload}
          disabled={loading || !file}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Processing PDF...
            </>
          ) : (
            <>
              🚀 Upload & Process PDF
            </>
          )}
        </button>


        {/* AI Tools */}
        {pdfText && (
          <div className="ai-section">

            <div className="ai-title">
              <h2>🤖 AI Study Tools</h2>
              <p>
                Your PDF is ready. Choose what you want to do next.
              </p>
            </div>


            <div className="ai-tools">

              <button
                className="ai-tool summary"
                onClick={generateSummary}
                disabled={loading}
              >
                <span>🤖</span>
                <div>
                  <strong>AI Summary</strong>
                  <small>
                    Generate an intelligent summary
                  </small>
                </div>
              </button>


              <button
                className="ai-tool quiz"
                onClick={generateQuiz}
                disabled={loading}
              >
                <span>🧠</span>
                <div>
                  <strong>Generate Quiz</strong>
                  <small>
                    Test your knowledge
                  </small>
                </div>
              </button>


              <button
                className="ai-tool chat"
                onClick={openChat}
                disabled={loading}
              >
                <span>💬</span>
                <div>
                  <strong>Chat with PDF</strong>
                  <small>
                    Ask questions about your PDF
                  </small>
                </div>
              </button>

            </div>

          </div>
        )}

      </div>


      {/* Footer */}
      <footer className="upload-footer">
        🔒 Your study material is processed securely
      </footer>

    </div>
  );
}

export default UploadPDF;