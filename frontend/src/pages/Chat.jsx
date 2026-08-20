import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function Chat() {
  const location = useLocation();
  const navigate = useNavigate();

  const pdfText = location.state?.pdfText || "";

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // ================================
  // ASK AI
  // ================================
  const askAI = async () => {
    const userQuestion = question.trim();

    if (!userQuestion) {
      return;
    }

    if (!pdfText) {
      alert("Please upload PDF first.");
      return;
    }

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: userQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/chat",
        {
          question: userQuestion,
          pdfText: pdfText,
        }
      );

      const answer =
        res.data.answer ||
        res.data.response ||
        res.data.message ||
        "No answer received from AI.";

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: answer,
        },
      ]);
    } catch (error) {
      console.error("Chat Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: "❌ Chat service is not available yet. Please check the backend.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // QUICK QUESTION
  // ================================
  const selectQuestion = (text) => {
    setQuestion(text);
  };

  // ================================
  // ENTER KEY
  // ================================
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askAI();
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        padding: "30px 15px",
        color: "#f8fafc",
      }}
    >
      {/* ================================
          PDF READY STATUS
      ================================= */}
      <div
        style={{
          maxWidth: "660px",
          margin: "0 auto 18px",
          background: "#064e3b",
          border: "1px solid #166534",
          borderRadius: "15px",
          padding: "18px 22px",
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <div
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: "#22c55e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
          }}
        >
          🤖
        </div>

        <div>
          <div
            style={{
              fontWeight: "700",
              fontSize: "15px",
            }}
          >
            PDF Context Ready
          </div>

          <div
            style={{
              marginTop: "4px",
              fontSize: "12px",
              color: "#bbf7d0",
            }}
          >
            AI will answer questions using your uploaded PDF.
          </div>
        </div>

        <div
          style={{
            marginLeft: "auto",
            background: "#15803d",
            padding: "7px 12px",
            borderRadius: "20px",
            fontSize: "11px",
            fontWeight: "700",
          }}
        >
          ✓ Ready
        </div>
      </div>

      {/* ================================
          MAIN CHAT
      ================================= */}
      <div
        style={{
          maxWidth: "660px",
          height: "560px",
          margin: "0 auto",
          border: "1px solid #334155",
          borderRadius: "18px",
          background: "#111c35",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            padding: "25px 22px",
            borderBottom: "1px solid #334155",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: "25px",
                fontWeight: "800",
              }}
            >
              🤖 AI Study Assistant
            </h1>

            <span
              style={{
                color: "#22c55e",
                fontSize: "12px",
                fontWeight: "600",
              }}
            >
              • Online
            </span>
          </div>

          <p
            style={{
              margin: "12px 0 0",
              color: "#cbd5e1",
              fontSize: "14px",
            }}
          >
            Ask anything about your study material
          </p>
        </div>

        {/* ================================
            MESSAGES
        ================================= */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px",
          }}
        >
          {/* START SCREEN */}
          {messages.length === 0 && (
            <div
              style={{
                textAlign: "center",
                marginTop: "75px",
              }}
            >
              <div
                style={{
                  color: "#cbd5e1",
                  fontSize: "15px",
                  marginBottom: "25px",
                }}
              >
                Ask a question about your uploaded PDF 📚
              </div>

              {/* 3 QUICK OPTIONS */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                {/* OPTION 1 */}
                <button
                  onClick={() =>
                    selectQuestion(
                      "What is the main topic of this PDF?"
                    )
                  }
                  style={{
                    padding: "12px 16px",
                    borderRadius: "10px",
                    border: "1px solid #3b82f6",
                    background: "#172554",
                    color: "#bfdbfe",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "12px",
                  }}
                >
                  📚 Main Topic
                </button>

                {/* OPTION 2 */}
                <button
                  onClick={() =>
                    selectQuestion(
                      "What are the important topics in this PDF?"
                    )
                  }
                  style={{
                    padding: "12px 16px",
                    borderRadius: "10px",
                    border: "1px solid #8b5cf6",
                    background: "#2e1065",
                    color: "#ddd6fe",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "12px",
                  }}
                >
                  ⭐ Important Topics
                </button>

                {/* OPTION 3 */}
                <button
                  onClick={() =>
                    selectQuestion(
                      "Explain the most important topic in this PDF in simple language."
                    )
                  }
                  style={{
                    padding: "12px 16px",
                    borderRadius: "10px",
                    border: "1px solid #06b6d4",
                    background: "#083344",
                    color: "#a5f3fc",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "12px",
                  }}
                >
                  🤖 Explain Topic
                </button>
              </div>
            </div>
          )}

          {/* CHAT MESSAGES */}
          {messages.map((msg, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent:
                  msg.type === "user" ? "flex-end" : "flex-start",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  maxWidth: "78%",
                  padding: "13px 15px",
                  borderRadius: "12px",
                  background:
                    msg.type === "user"
                      ? "#4f46e5"
                      : "#17243e",
                  border:
                    msg.type === "user"
                      ? "none"
                      : "1px solid #334155",
                  color: "#f8fafc",
                  lineHeight: "1.6",
                  fontSize: "13px",
                  whiteSpace: "pre-wrap",
                }}
              >
                <div
                  style={{
                    fontSize: "10px",
                    color:
                      msg.type === "user"
                        ? "#c7d2fe"
                        : "#94a3b8",
                    marginBottom: "6px",
                    fontWeight: "700",
                  }}
                >
                  {msg.type === "user" ? "👤 You" : "🤖 AI"}
                </div>

                {msg.text}
              </div>
            </div>
          ))}

          {/* LOADING */}
          {loading && (
            <div
              style={{
                display: "flex",
                justifyContent: "flex-start",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  background: "#17243e",
                  border: "1px solid #334155",
                  padding: "13px 16px",
                  borderRadius: "12px",
                  color: "#94a3b8",
                  fontSize: "13px",
                }}
              >
                🤖 AI is thinking...
              </div>
            </div>
          )}
        </div>

        {/* ================================
            INPUT AREA
        ================================= */}
        <div
          style={{
            padding: "13px",
            borderTop: "1px solid #334155",
            display: "flex",
            gap: "9px",
            background: "#101a30",
          }}
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question about your PDF..."
            disabled={loading}
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "9px",
              border: "1px solid #334155",
              background: "#18253f",
              color: "white",
              outline: "none",
              fontSize: "13px",
            }}
          />

          <button
            onClick={askAI}
            disabled={loading || !question.trim()}
            style={{
              padding: "0 20px",
              border: "none",
              borderRadius: "9px",
              background:
                loading || !question.trim()
                  ? "#374151"
                  : "#4f46e5",
              color: "white",
              cursor:
                loading || !question.trim()
                  ? "not-allowed"
                  : "pointer",
              fontWeight: "700",
            }}
          >
            {loading ? "..." : "➤ Ask AI"}
          </button>
        </div>
      </div>

      {/* ================================
          BOTTOM BUTTONS
      ================================= */}
      <div
        style={{
          maxWidth: "660px",
          margin: "16px auto 0",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => navigate("/upload")}
          style={{
            padding: "10px 15px",
            borderRadius: "9px",
            border: "1px solid #334155",
            background: "#17243e",
            color: "#cbd5e1",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "12px",
          }}
        >
          📤 Upload Another PDF
        </button>

        <button
          onClick={() => navigate("/summary")}
          style={{
            padding: "10px 15px",
            borderRadius: "9px",
            border: "1px solid #334155",
            background: "#17243e",
            color: "#cbd5e1",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "12px",
          }}
        >
          🤖 View Summary
        </button>

        <button
          onClick={() => navigate("/quiz")}
          style={{
            padding: "10px 15px",
            borderRadius: "9px",
            border: "1px solid #334155",
            background: "#17243e",
            color: "#cbd5e1",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "12px",
          }}
        >
          🧠 Take Quiz
        </button>
      </div>

      {/* FOOTER */}
      <div
        style={{
          maxWidth: "660px",
          margin: "20px auto 0",
          paddingTop: "15px",
          borderTop: "1px solid #1e293b",
          textAlign: "center",
          color: "#64748b",
          fontSize: "10px",
        }}
      >
        🤖 AI Study Assistant • Learn Smarter, Not Harder
      </div>
    </div>
  );
}

export default Chat;