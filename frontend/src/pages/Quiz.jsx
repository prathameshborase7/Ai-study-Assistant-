import { useLocation, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";

function Quiz() {
  const location = useLocation();
  const navigate = useNavigate();

  const quizText = location.state?.quiz || "";

  // ==============================
  // PARSE AI QUIZ TEXT
  // ==============================
  const questions = useMemo(() => {
    if (!quizText) return [];

    // Split using question numbers:
    // 1) / 1. / Q1 / Question 1
    const blocks = quizText
      .split(
        /(?=(?:Q(?:uestion)?\s*)?\d+\s*[\).:])/gi
      )
      .map((item) => item.trim())
      .filter((item) => item.length > 20);

    const parsed = [];

    blocks.forEach((block) => {
      // Question
      const questionMatch = block.match(
        /^(?:Q(?:uestion)?\s*)?\d+\s*[\).:]\s*(.*?)(?=\s*[a-dA-D]\s*[\).:])/is
      );

      if (!questionMatch) return;

      const question = questionMatch[1].trim();

      // Options
      const optionRegex =
        /(?:^|\s)([a-dA-D])\s*[\).:]\s*(.*?)(?=\s+[a-dA-D]\s*[\).:]|\s+Correct\s+Answer\s*:|$)/gis;

      const options = [];
      let match;

      while ((match = optionRegex.exec(block)) !== null) {
        options.push({
          key: match[1].toUpperCase(),
          text: match[2].trim(),
        });
      }

      // Correct answer
      const answerMatch = block.match(
        /Correct\s*Answer\s*:\s*([a-dA-D])/i
      );

      const correctAnswer = answerMatch
        ? answerMatch[1].toUpperCase()
        : "";

      if (question && options.length >= 4) {
        parsed.push({
          question,
          options: options.slice(0, 4),
          answer: correctAnswer,
        });
      }
    });

    return parsed.slice(0, 10);
  }, [quizText]);

  // ==============================
  // QUIZ STATE
  // ==============================
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // ==============================
  // SELECT ANSWER
  // ==============================
  const selectAnswer = (answer) => {
    if (submitted) return;

    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion]: answer,
    }));
  };

  // ==============================
  // NEXT
  // ==============================
  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  // ==============================
  // PREVIOUS
  // ==============================
  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  // ==============================
  // SUBMIT
  // ==============================
  const submitQuiz = () => {
    setSubmitted(true);
  };

  // ==============================
  // RETAKE
  // ==============================
  const retakeQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setSubmitted(false);
  };

  // ==============================
  // SCORE
  // ==============================
  const score = questions.reduce((total, question, index) => {
    if (selectedAnswers[index] === question.answer) {
      return total + 1;
    }

    return total;
  }, 0);

  const percentage =
    questions.length > 0
      ? Math.round((score / questions.length) * 100)
      : 0;

  // ==============================
  // NO QUIZ
  // ==============================
  if (!quizText) {
    return (
      <div style={styles.page}>
        <div style={styles.emptyCard}>
          <div style={styles.emptyIcon}>❓</div>

          <h2>No Quiz Available</h2>

          <p>
            Please upload a PDF and generate a quiz first.
          </p>

          <button
            style={styles.primaryButton}
            onClick={() => navigate("/upload")}
          >
            📄 Upload PDF
          </button>
        </div>
      </div>
    );
  }

  // ==============================
  // PARSING FAILED
  // ==============================
  if (questions.length === 0) {
    return (
      <div style={styles.page}>
        <div style={styles.mainCard}>
          <div style={styles.header}>
            <div>
              <p style={styles.smallTitle}>AI STUDY ASSISTANT</p>
              <h1 style={styles.title}>❓ AI Quiz Generator</h1>
              <p style={styles.subtitle}>
                Your AI-generated quiz is ready.
              </p>
            </div>
          </div>

          <div style={styles.errorBox}>
            <h3>⚠️ Quiz format could not be read</h3>
            <p>
              The AI generated the quiz, but the questions could
              not be converted into interactive MCQs.
            </p>
          </div>

          <pre style={styles.rawQuiz}>{quizText}</pre>

          <button
            style={styles.primaryButton}
            onClick={() => navigate("/dashboard")}
          >
            ⬅ Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const selected = selectedAnswers[currentQuestion];

  // ==============================
  // RESULT SCREEN
  // ==============================
  if (submitted) {
    return (
      <div style={styles.page}>
        <div style={styles.resultCard}>
          <div style={styles.resultIcon}>
            {percentage >= 80
              ? "🏆"
              : percentage >= 50
              ? "👍"
              : "📚"}
          </div>

          <p style={styles.smallTitle}>QUIZ COMPLETED</p>

          <h1 style={styles.resultTitle}>
            Your Quiz Result
          </h1>

          <div style={styles.scoreCircle}>
            <strong>{score}</strong>
            <span>/ {questions.length}</span>
          </div>

          <h2 style={styles.percentage}>
            {percentage}%
          </h2>

          <p style={styles.resultMessage}>
            {percentage >= 80
              ? "Excellent work! 🎉"
              : percentage >= 50
              ? "Good job! Keep practicing. 💪"
              : "Keep learning and try again! 📖"}
          </p>

          <div style={styles.resultStats}>
            <div style={styles.resultStat}>
              <span>✅</span>
              <strong>{score}</strong>
              <small>Correct</small>
            </div>

            <div style={styles.resultStat}>
              <span>❌</span>
              <strong>{questions.length - score}</strong>
              <small>Wrong</small>
            </div>

            <div style={styles.resultStat}>
              <span>📝</span>
              <strong>{questions.length}</strong>
              <small>Total</small>
            </div>
          </div>

          <div style={styles.resultButtons}>
            <button
              style={styles.primaryButton}
              onClick={retakeQuiz}
            >
              🔄 Retake Quiz
            </button>

            <button
              style={styles.secondaryButton}
              onClick={() => navigate("/dashboard")}
            >
              🏠 Dashboard
            </button>
          </div>
        </div>

        {/* ANSWER REVIEW */}

        <div style={styles.reviewCard}>
          <h2 style={styles.reviewTitle}>
            📋 Answer Review
          </h2>

          {questions.map((q, index) => {
            const isCorrect =
              selectedAnswers[index] === q.answer;

            return (
              <div
                key={index}
                style={{
                  ...styles.reviewItem,
                  borderLeft: isCorrect
                    ? "5px solid #22c55e"
                    : "5px solid #ef4444",
                }}
              >
                <div style={styles.reviewHeader}>
                  <strong>
                    Question {index + 1}
                  </strong>

                  <span
                    style={{
                      ...styles.reviewBadge,
                      background: isCorrect
                        ? "#dcfce7"
                        : "#fee2e2",
                      color: isCorrect
                        ? "#166534"
                        : "#991b1b",
                    }}
                  >
                    {isCorrect
                      ? "✓ Correct"
                      : "✕ Wrong"}
                  </span>
                </div>

                <p style={styles.reviewQuestion}>
                  {q.question}
                </p>

                <p style={styles.answerText}>
                  <strong>Your answer:</strong>{" "}
                  {selectedAnswers[index] || "Not answered"}
                </p>

                <p style={styles.answerText}>
                  <strong>Correct answer:</strong>{" "}
                  {q.answer}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==============================
  // QUIZ SCREEN
  // ==============================
  return (
    <div style={styles.page}>
      <div style={styles.quizContainer}>

        {/* HEADER */}

        <div style={styles.topHeader}>
          <div>
            <p style={styles.smallTitle}>
              AI STUDY ASSISTANT
            </p>

            <h1 style={styles.title}>
              ❓ AI Quiz Generator
            </h1>

            <p style={styles.subtitle}>
              Test your knowledge using an AI-generated quiz
              from your study material.
            </p>
          </div>

          <div style={styles.quizBadge}>
            🤖 AI Powered
          </div>
        </div>

        {/* PROGRESS */}

        <div style={styles.progressCard}>
          <div style={styles.progressTop}>
            <strong>
              Question {currentQuestion + 1} of{" "}
              {questions.length}
            </strong>

            <span>
              {Math.round(
                ((currentQuestion + 1) /
                  questions.length) *
                  100
              )}
              %
            </span>
          </div>

          <div style={styles.progressBackground}>
            <div
              style={{
                ...styles.progressFill,
                width: `${
                  ((currentQuestion + 1) /
                    questions.length) *
                  100
                }%`,
              }}
            />
          </div>
        </div>

        {/* QUESTION */}

        <div style={styles.questionCard}>
          <div style={styles.questionNumber}>
            Q{currentQuestion + 1}
          </div>

          <h2 style={styles.question}>
            {question.question}
          </h2>

          <div style={styles.options}>
            {question.options.map((option) => {
              const isSelected =
                selected === option.key;

              return (
                <button
                  key={option.key}
                  onClick={() =>
                    selectAnswer(option.key)
                  }
                  style={{
                    ...styles.option,
                    ...(isSelected
                      ? styles.selectedOption
                      : {}),
                  }}
                >
                  <span
                    style={{
                      ...styles.optionLetter,
                      ...(isSelected
                        ? styles.selectedLetter
                        : {}),
                    }}
                  >
                    {option.key}
                  </span>

                  <span style={styles.optionText}>
                    {option.text}
                  </span>

                  {isSelected && (
                    <span style={styles.check}>
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* NAVIGATION */}

        <div style={styles.navigation}>
          <button
            onClick={previousQuestion}
            disabled={currentQuestion === 0}
            style={{
              ...styles.secondaryButton,
              opacity:
                currentQuestion === 0 ? 0.4 : 1,
              cursor:
                currentQuestion === 0
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            ← Previous
          </button>

          {currentQuestion ===
          questions.length - 1 ? (
            <button
              onClick={submitQuiz}
              style={styles.submitButton}
            >
              🎯 Submit Quiz
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              style={styles.primaryButton}
            >
              Next Question →
            </button>
          )}
        </div>

        {/* ANSWER STATUS */}

        <div style={styles.bottomInfo}>
          <span>
            📝 {Object.keys(selectedAnswers).length} answered
          </span>

          <span>
            💡 Select one option before moving ahead
          </span>
        </div>

        {/* DASHBOARD */}

        <button
          style={styles.dashboardButton}
          onClick={() => navigate("/dashboard")}
        >
          🏠 Back to Dashboard
        </button>
      </div>
    </div>
  );
}

// ========================================
// STYLES
// ========================================

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #0f172a, #111827, #172554)",
    color: "#f8fafc",
    padding: "45px 20px",
    fontFamily:
      "Inter, Arial, Helvetica, sans-serif",
  },

  quizContainer: {
    width: "100%",
    maxWidth: "900px",
    margin: "0 auto",
  },

  mainCard: {
    maxWidth: "900px",
    margin: "0 auto",
  },

  topHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "20px",
    marginBottom: "25px",
  },

  smallTitle: {
    margin: "0 0 8px",
    color: "#818cf8",
    fontSize: "12px",
    fontWeight: "800",
    letterSpacing: "2px",
  },

  title: {
    margin: 0,
    fontSize: "32px",
    fontWeight: "800",
    color: "#ffffff",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: "14px",
    marginTop: "8px",
  },

  quizBadge: {
    background:
      "linear-gradient(135deg, #312e81, #7c3aed)",
    border: "1px solid #8b5cf6",
    padding: "10px 16px",
    borderRadius: "30px",
    fontSize: "12px",
    fontWeight: "700",
    whiteSpace: "nowrap",
  },

  progressCard: {
    background: "#111c33",
    border: "1px solid #263657",
    borderRadius: "16px",
    padding: "18px 20px",
    marginBottom: "20px",
  },

  progressTop: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
    fontSize: "13px",
    color: "#cbd5e1",
  },

  progressBackground: {
    height: "8px",
    background: "#26344f",
    borderRadius: "20px",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    background:
      "linear-gradient(90deg, #2563eb, #8b5cf6)",
    borderRadius: "20px",
    transition: "width 0.3s ease",
  },

  questionCard: {
    background: "#111c33",
    border: "1px solid #293b5f",
    borderRadius: "20px",
    padding: "30px",
    boxShadow:
      "0 20px 50px rgba(0,0,0,0.25)",
  },

  questionNumber: {
    width: "48px",
    height: "48px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      "linear-gradient(135deg, #2563eb, #7c3aed)",
    fontWeight: "800",
    fontSize: "16px",
    marginBottom: "20px",
  },

  question: {
    fontSize: "21px",
    lineHeight: "1.5",
    color: "#f8fafc",
    marginBottom: "25px",
  },

  options: {
    display: "flex",
    flexDirection: "column",
    gap: "13px",
  },

  option: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "16px",
    background: "#17233b",
    border: "1px solid #33466b",
    borderRadius: "14px",
    color: "#e2e8f0",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "15px",
    transition: "all 0.2s ease",
  },

  selectedOption: {
    background:
      "linear-gradient(135deg, #172554, #312e81)",
    border: "1px solid #6366f1",
    boxShadow:
      "0 0 0 2px rgba(99,102,241,0.15)",
  },

  optionLetter: {
    minWidth: "35px",
    height: "35px",
    borderRadius: "10px",
    background: "#263653",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "800",
    color: "#cbd5e1",
  },

  selectedLetter: {
    background: "#6366f1",
    color: "#ffffff",
  },

  optionText: {
    flex: 1,
    lineHeight: "1.5",
  },

  check: {
    color: "#86efac",
    fontSize: "20px",
    fontWeight: "900",
  },

  navigation: {
    display: "flex",
    justifyContent: "space-between",
    gap: "15px",
    marginTop: "20px",
  },

  primaryButton: {
    border: "none",
    borderRadius: "12px",
    padding: "13px 22px",
    background:
      "linear-gradient(135deg, #2563eb, #4f46e5)",
    color: "#ffffff",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "14px",
    boxShadow:
      "0 8px 25px rgba(37,99,235,0.25)",
  },

  secondaryButton: {
    border: "1px solid #475569",
    borderRadius: "12px",
    padding: "13px 22px",
    background: "#17233b",
    color: "#e2e8f0",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "14px",
  },

  submitButton: {
    border: "none",
    borderRadius: "12px",
    padding: "13px 25px",
    background:
      "linear-gradient(135deg, #16a34a, #059669)",
    color: "#ffffff",
    fontWeight: "800",
    cursor: "pointer",
    fontSize: "14px",
    boxShadow:
      "0 8px 25px rgba(22,163,74,0.25)",
  },

  bottomInfo: {
    display: "flex",
    justifyContent: "space-between",
    color: "#64748b",
    fontSize: "12px",
    marginTop: "15px",
  },

  dashboardButton: {
    display: "block",
    margin: "25px auto 0",
    border: "none",
    background: "transparent",
    color: "#818cf8",
    cursor: "pointer",
    fontWeight: "700",
  },

  resultCard: {
    maxWidth: "650px",
    margin: "0 auto",
    textAlign: "center",
    background: "#111c33",
    border: "1px solid #293b5f",
    borderRadius: "24px",
    padding: "40px",
  },

  resultIcon: {
    fontSize: "55px",
    marginBottom: "10px",
  },

  resultTitle: {
    fontSize: "30px",
    margin: "5px 0",
  },

  scoreCircle: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    margin: "30px auto 10px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background:
      "linear-gradient(135deg, #312e81, #4f46e5)",
    border: "8px solid #1e293b",
    boxShadow:
      "0 0 40px rgba(99,102,241,0.25)",
  },

  percentage: {
    fontSize: "32px",
    margin: "10px 0",
    color: "#a5b4fc",
  },

  resultMessage: {
    color: "#94a3b8",
  },

  resultStats: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "12px",
    margin: "30px 0",
  },

  resultStat: {
    background: "#17233b",
    border: "1px solid #33466b",
    borderRadius: "14px",
    padding: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },

  resultButtons: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap",
  },

  reviewCard: {
    maxWidth: "900px",
    margin: "25px auto 0",
    background: "#111c33",
    border: "1px solid #293b5f",
    borderRadius: "20px",
    padding: "25px",
  },

  reviewTitle: {
    marginTop: 0,
  },

  reviewItem: {
    background: "#17233b",
    padding: "18px",
    borderRadius: "12px",
    marginTop: "15px",
  },

  reviewHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
  },

  reviewBadge: {
    padding: "5px 10px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "800",
  },

  reviewQuestion: {
    color: "#e2e8f0",
    lineHeight: "1.5",
  },

  answerText: {
    color: "#94a3b8",
    fontSize: "13px",
  },

  emptyCard: {
    maxWidth: "500px",
    margin: "100px auto",
    textAlign: "center",
    background: "#111c33",
    padding: "40px",
    borderRadius: "20px",
    border: "1px solid #293b5f",
  },

  emptyIcon: {
    fontSize: "50px",
  },

  errorBox: {
    background: "#451a03",
    border: "1px solid #92400e",
    color: "#fed7aa",
    padding: "20px",
    borderRadius: "14px",
    marginBottom: "20px",
  },

  rawQuiz: {
    whiteSpace: "pre-wrap",
    background: "#111827",
    border: "1px solid #334155",
    padding: "20px",
    borderRadius: "14px",
    color: "#cbd5e1",
    lineHeight: "1.7",
    marginBottom: "20px",
  },
};

export default Quiz;