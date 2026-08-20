import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <nav
      style={{
        background: darkMode
          ? "rgba(15,23,42,0.95)"
          : "rgba(255,255,255,0.95)",
        backdropFilter: "blur(15px)",
        padding: "18px 35px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 999,
        boxShadow: "0 5px 20px rgba(0,0,0,0.15)",
        transition: "0.35s",
      }}
    >
      {/* Logo */}
      <h2
        onClick={() => navigate("/dashboard")}
        style={{
          margin: 0,
          cursor: "pointer",
          color: "#3b82f6",
          fontWeight: "700",
        }}
      >
        🤖 AI Study Assistant
      </h2>

      {/* Buttons */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          alignItems: "center",
        }}
      >
        <button style={buttonStyle} onClick={() => navigate("/dashboard")}>
          Dashboard
        </button>

        <button style={buttonStyle} onClick={() => navigate("/profile")}>
          👤 Profile
        </button>

        <button style={buttonStyle} onClick={() => navigate("/upload")}>
          Upload
        </button>

        <button style={buttonStyle} onClick={() => navigate("/notes")}>
          Notes
        </button>

        {/* Dark Mode */}
        <button
          onClick={toggleTheme}
          style={{
            ...buttonStyle,
            background: darkMode ? "#f59e0b" : "#111827",
          }}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

        <button
          onClick={() => navigate("/login")}
          style={{
            ...buttonStyle,
            background: "#ef4444",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

const buttonStyle = {
  border: "none",
  background: "#2563eb",
  color: "white",
  padding: "10px 18px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  transition: "all 0.3s ease",
};

export default Navbar;