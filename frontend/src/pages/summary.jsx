import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Summary.css";

function Summary() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get AI generated summary from Upload PDF page
  const summary = location.state?.summary || "No summary available.";

  // ==============================
  // SAVE SUMMARY AS NOTE
  // ==============================
  const saveNote = async () => {
    try {
      await axios.post("http://localhost:5000/api/notes", {
        title: "AI Summary",
        content: summary,
      });

      alert("✅ Note Saved Successfully!");
    } catch (error) {
      console.error("Save Note Error:", error);
      alert("❌ Failed to Save Note");
    }
  };

  // ==============================
  // COPY SUMMARY
  // ==============================
  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);

      alert("✅ Summary Copied!");
    } catch (error) {
      console.error("Copy Error:", error);
      alert("❌ Failed to Copy Summary");
    }
  };

  // ==============================
  // DOWNLOAD SUMMARY
  // ==============================
  const downloadSummary = () => {
    const blob = new Blob([summary], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "AI-Summary.txt";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="summary-page">

      {/* =================================
          HEADER
      ================================= */}

      <header className="summary-header">

        <button
          className="summary-back"
          onClick={() => navigate("/dashboard")}
        >
          ← Dashboard
        </button>

        <div className="summary-heading">

          <span>AI STUDY ASSISTANT</span>

          <h1>🤖 AI Summary</h1>

          <p>
            Your study material has been transformed into an
            easy-to-understand summary.
          </p>

        </div>

      </header>


      {/* =================================
          MAIN CONTENT
      ================================= */}

      <main className="summary-container">


        {/* AI STATUS */}

        <div className="ai-status">

          <div className="ai-status-icon">
            ✨
          </div>

          <div>

            <strong>
              AI Summary Generated
            </strong>

            <p>
              Your study material has been successfully processed.
            </p>

          </div>

          <span>
            ✓ Ready
          </span>

        </div>


        {/* =================================
            SUMMARY CARD
        ================================= */}

        <section className="summary-card">


          {/* CARD HEADER */}

          <div className="summary-card-header">

            <div>

              <h2>
                📚 Study Summary
              </h2>

              <p>
                AI-generated summary from your uploaded PDF
              </p>

            </div>


            <div className="summary-badge">
              🤖 AI Generated
            </div>

          </div>


          {/* =================================
              ACTUAL SUMMARY
          ================================= */}

          <div className="summary-content">

            {summary}

          </div>


          {/* =================================
              ACTION BUTTONS
          ================================= */}

          <div className="summary-actions">


            <button
              className="action-btn save"
              onClick={saveNote}
            >
              💾 Save Note
            </button>


            <button
              className="action-btn copy"
              onClick={copySummary}
            >
              📋 Copy
            </button>


            <button
              className="action-btn download"
              onClick={downloadSummary}
            >
              📥 Download
            </button>


            <button
              className="action-btn notes"
              onClick={() => navigate("/notes")}
            >
              📝 My Notes
            </button>


          </div>

        </section>


        {/* =================================
            STUDY TIP
        ================================= */}

        <section className="tips-card">

          <div className="tips-icon">
            💡
          </div>


          <div>

            <h3>
              Study Tip
            </h3>

            <p>
              Read the summary once and then test your
              understanding using the AI Quiz feature.
            </p>

          </div>


          <button
            onClick={() => navigate("/quiz")}
          >
            Take Quiz →
          </button>

        </section>


        {/* =================================
            BOTTOM ACTIONS
        ================================= */}

        <div className="bottom-actions">


          <button
            onClick={() => navigate("/upload")}
          >
            📤 Upload Another PDF
          </button>


          <button
            onClick={() => navigate("/dashboard")}
          >
            🏠 Back to Dashboard
          </button>


        </div>


      </main>


      {/* =================================
          FOOTER
      ================================= */}

      <footer className="summary-footer">

        🤖 AI Study Assistant • Learn Smarter, Not Harder

      </footer>

    </div>
  );
}

export default Summary;