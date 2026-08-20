import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function MyNotes() {
  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedNote, setSelectedNote] = useState(null);

  // ========================================
  // FETCH NOTES
  // ========================================

  const fetchNotes = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:5000/api/notes"
      );

      console.log("Notes API Response:", response.data);

      // IMPORTANT:
      // Backend response = { success: true, notes: [] }

      if (Array.isArray(response.data.notes)) {
        setNotes(response.data.notes);
      } else {
        setNotes([]);
      }
    } catch (error) {
      console.error("Fetch Notes Error:", error);

      setNotes([]);

      alert("❌ Failed to load notes");
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // LOAD NOTES
  // ========================================

  useEffect(() => {
    fetchNotes();
  }, []);

  // ========================================
  // DELETE NOTE
  // ========================================

  const deleteNote = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/notes/${id}`
      );

      // Remove deleted note from UI
      setNotes((prevNotes) =>
        prevNotes.filter((note) => note._id !== id)
      );

      alert("✅ Note deleted successfully");
    } catch (error) {
      console.error("Delete Note Error:", error);

      alert("❌ Failed to delete note");
    }
  };

  // ========================================
  // COPY NOTE
  // ========================================

  const copyNote = async (content) => {
    try {
      await navigator.clipboard.writeText(content);

      alert("✅ Note copied to clipboard");
    } catch (error) {
      console.error("Copy Error:", error);

      alert("❌ Failed to copy note");
    }
  };

  // ========================================
  // SEARCH
  // ========================================

  const filteredNotes = Array.isArray(notes)
    ? notes.filter((note) => {
        const title = note.title || "";
        const content = note.content || "";

        return (
          title
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          content
            .toLowerCase()
            .includes(search.toLowerCase())
        );
      })
    : [];

  // ========================================
  // FORMAT DATE
  // ========================================

  const formatDate = (date) => {
    if (!date) {
      return "Unknown date";
    }

    return new Date(date).toLocaleString();
  };

  // ========================================
  // UI
  // ========================================

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a, #172554)",
        color: "#f8fafc",
        padding: "35px 20px",
      }}
    >
      {/* ========================================
          HEADER
      ======================================== */}

      <div
        style={{
          maxWidth: "1050px",
          margin: "0 auto",
        }}
      >
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            border: "1px solid #334155",
            background: "#17243e",
            color: "#bfdbfe",
            padding: "10px 16px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "700",
            marginBottom: "25px",
          }}
        >
          ← Dashboard
        </button>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "20px",
            flexWrap: "wrap",
            marginBottom: "25px",
          }}
        >
          <div>
            <div
              style={{
                color: "#818cf8",
                fontSize: "12px",
                fontWeight: "800",
                letterSpacing: "2px",
                marginBottom: "7px",
              }}
            >
              AI STUDY ASSISTANT
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: "36px",
                fontWeight: "800",
              }}
            >
              📝 My Notes
            </h1>

            <p
              style={{
                color: "#94a3b8",
                marginTop: "8px",
                fontSize: "14px",
              }}
            >
              Your saved AI study notes in one place.
            </p>
          </div>

          {/* Note Count */}

          <div
            style={{
              background: "#1e293b",
              border: "1px solid #334155",
              padding: "14px 20px",
              borderRadius: "14px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: "#60a5fa",
                fontSize: "24px",
                fontWeight: "800",
              }}
            >
              {notes.length}
            </div>

            <div
              style={{
                color: "#94a3b8",
                fontSize: "11px",
              }}
            >
              Saved Notes
            </div>
          </div>
        </div>

        {/* ========================================
            SEARCH BAR
        ======================================== */}

        <div
          style={{
            background: "#111c35",
            border: "1px solid #334155",
            borderRadius: "15px",
            padding: "15px",
            marginBottom: "25px",
          }}
        >
          <input
            type="text"
            placeholder="🔍 Search your notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px 16px",
              borderRadius: "10px",
              border: "1px solid #334155",
              background: "#18253f",
              color: "#f8fafc",
              outline: "none",
              fontSize: "14px",
            }}
          />
        </div>

        {/* ========================================
            LOADING
        ======================================== */}

        {loading && (
          <div
            style={{
              background: "#111c35",
              border: "1px solid #334155",
              borderRadius: "18px",
              padding: "50px",
              textAlign: "center",
              color: "#94a3b8",
            }}
          >
            <div style={{ fontSize: "30px" }}>🤖</div>

            <p>Loading your notes...</p>
          </div>
        )}

        {/* ========================================
            NO NOTES
        ======================================== */}

        {!loading && notes.length === 0 && (
          <div
            style={{
              background: "#111c35",
              border: "1px solid #334155",
              borderRadius: "18px",
              padding: "60px 25px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "55px",
                marginBottom: "15px",
              }}
            >
              📝
            </div>

            <h2
              style={{
                margin: "0 0 8px",
              }}
            >
              No Notes Yet
            </h2>

            <p
              style={{
                color: "#94a3b8",
                fontSize: "13px",
              }}
            >
              Save an AI Summary and it will appear here.
            </p>

            <button
              onClick={() => navigate("/upload")}
              style={{
                marginTop: "15px",
                padding: "12px 20px",
                border: "none",
                borderRadius: "10px",
                background: "#4f46e5",
                color: "white",
                cursor: "pointer",
                fontWeight: "700",
              }}
            >
              📤 Upload PDF
            </button>
          </div>
        )}

        {/* ========================================
            SEARCH EMPTY
        ======================================== */}

        {!loading &&
          notes.length > 0 &&
          filteredNotes.length === 0 && (
            <div
              style={{
                background: "#111c35",
                border: "1px solid #334155",
                borderRadius: "18px",
                padding: "50px",
                textAlign: "center",
                color: "#94a3b8",
              }}
            >
              🔍 No notes found for "{search}"
            </div>
          )}

        {/* ========================================
            NOTES GRID
        ======================================== */}

        {!loading && filteredNotes.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "18px",
            }}
          >
            {filteredNotes.map((note) => (
              <div
                key={note._id}
                style={{
                  background: "#111c35",
                  border: "1px solid #334155",
                  borderRadius: "18px",
                  padding: "22px",
                  boxShadow:
                    "0 12px 30px rgba(0,0,0,0.18)",
                }}
              >
                {/* Note Header */}

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "10px",
                    marginBottom: "15px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#818cf8",
                        fontWeight: "800",
                        marginBottom: "5px",
                      }}
                    >
                      🤖 AI GENERATED
                    </div>

                    <h2
                      style={{
                        margin: 0,
                        fontSize: "18px",
                        color: "#f8fafc",
                      }}
                    >
                      {note.title || "Untitled Note"}
                    </h2>
                  </div>

                  <span
                    style={{
                      background: "#172554",
                      color: "#93c5fd",
                      padding: "6px 9px",
                      borderRadius: "20px",
                      fontSize: "10px",
                      fontWeight: "700",
                    }}
                  >
                    NOTE
                  </span>
                </div>

                {/* Date */}

                <div
                  style={{
                    color: "#64748b",
                    fontSize: "11px",
                    marginBottom: "15px",
                  }}
                >
                  📅 {formatDate(note.createdAt)}
                </div>

                {/* Content Preview */}

                <div
                  style={{
                    background: "#0f172a",
                    border: "1px solid #1e293b",
                    borderRadius: "12px",
                    padding: "15px",
                    color: "#cbd5e1",
                    fontSize: "13px",
                    lineHeight: "1.7",
                    minHeight: "100px",
                    maxHeight: "150px",
                    overflow: "hidden",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {note.content || "No content available."}
                </div>

                {/* Actions */}

                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                    marginTop: "15px",
                  }}
                >
                  <button
                    onClick={() => setSelectedNote(note)}
                    style={{
                      flex: 1,
                      padding: "10px",
                      border: "none",
                      borderRadius: "9px",
                      background: "#4f46e5",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: "700",
                      fontSize: "12px",
                    }}
                  >
                    👁 View
                  </button>

                  <button
                    onClick={() =>
                      copyNote(note.content || "")
                    }
                    style={{
                      flex: 1,
                      padding: "10px",
                      border: "none",
                      borderRadius: "9px",
                      background: "#0284c7",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: "700",
                      fontSize: "12px",
                    }}
                  >
                    📋 Copy
                  </button>

                  <button
                    onClick={() => deleteNote(note._id)}
                    style={{
                      flex: 1,
                      padding: "10px",
                      border: "none",
                      borderRadius: "9px",
                      background: "#dc2626",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: "700",
                      fontSize: "12px",
                    }}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ========================================
            BOTTOM BUTTONS
        ======================================== */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          <button
            onClick={() => navigate("/upload")}
            style={{
              padding: "12px 18px",
              border: "1px solid #334155",
              borderRadius: "10px",
              background: "#17243e",
              color: "#bfdbfe",
              cursor: "pointer",
              fontWeight: "700",
            }}
          >
            📤 Upload PDF
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            style={{
              padding: "12px 18px",
              border: "1px solid #334155",
              borderRadius: "10px",
              background: "#17243e",
              color: "#bfdbfe",
              cursor: "pointer",
              fontWeight: "700",
            }}
          >
            🏠 Dashboard
          </button>
        </div>
      </div>

      {/* ========================================
          VIEW NOTE MODAL
      ======================================== */}

      {selectedNote && (
        <div
          onClick={() => setSelectedNote(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.75)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
            zIndex: 9999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "750px",
              maxHeight: "85vh",
              overflowY: "auto",
              background: "#111c35",
              border: "1px solid #334155",
              borderRadius: "20px",
              padding: "25px",
              boxShadow:
                "0 20px 60px rgba(0,0,0,0.4)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "15px",
                marginBottom: "20px",
              }}
            >
              <div>
                <div
                  style={{
                    color: "#818cf8",
                    fontSize: "11px",
                    fontWeight: "800",
                  }}
                >
                  🤖 AI NOTE
                </div>

                <h2
                  style={{
                    margin: "5px 0 0",
                  }}
                >
                  {selectedNote.title}
                </h2>
              </div>

              <button
                onClick={() => setSelectedNote(null)}
                style={{
                  width: "35px",
                  height: "35px",
                  border: "none",
                  borderRadius: "50%",
                  background: "#334155",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                ✕
              </button>
            </div>

            <div
              style={{
                color: "#64748b",
                fontSize: "11px",
                marginBottom: "15px",
              }}
            >
              📅 {formatDate(selectedNote.createdAt)}
            </div>

            <div
              style={{
                background: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "12px",
                padding: "20px",
                color: "#cbd5e1",
                fontSize: "14px",
                lineHeight: "1.8",
                whiteSpace: "pre-wrap",
              }}
            >
              {selectedNote.content}
            </div>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "18px",
              }}
            >
              <button
                onClick={() =>
                  copyNote(selectedNote.content)
                }
                style={{
                  flex: 1,
                  padding: "12px",
                  border: "none",
                  borderRadius: "9px",
                  background: "#0284c7",
                  color: "white",
                  cursor: "pointer",
                  fontWeight: "700",
                }}
              >
                📋 Copy Note
              </button>

              <button
                onClick={() => setSelectedNote(null)}
                style={{
                  flex: 1,
                  padding: "12px",
                  border: "1px solid #334155",
                  borderRadius: "9px",
                  background: "#17243e",
                  color: "#cbd5e1",
                  cursor: "pointer",
                  fontWeight: "700",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          FOOTER
      ======================================== */}

      <div
        style={{
          maxWidth: "1050px",
          margin: "35px auto 0",
          paddingTop: "20px",
          borderTop: "1px solid #334155",
          textAlign: "center",
          color: "#64748b",
          fontSize: "11px",
        }}
      >
        🤖 AI Study Assistant • Learn Smarter, Not Harder
      </div>
    </div>
  );
}

export default MyNotes;