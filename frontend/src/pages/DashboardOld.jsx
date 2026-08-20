import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import FeatureCard from "../components/FeatureCard";
import StatsCard from "../components/StatsCard";
import Sidebar from "../components/Sidebar";

import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    pdfUploads: 0,
    summaries: 0,
    quizzes: 0,
    chats: 0,
    notes: 0,
    history: [],
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/dashboard/stats"
        );

        setStats(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchStats();
  }, []);

  return (
    <>
  <Sidebar />

<div
  style={{
    marginLeft: "260px",
    minHeight: "100vh",
    background: "#f8fafc",
  }}
></div>
    <Navbar />

<div className="dashboard">

  {/* Header */}
        <div className="header">
          <div className="logo">
            <h1>📚 AI Study Assistant</h1>
            <p>Welcome Back, Prathamesh 👋</p>
          </div>

          <div
  className="profile"
  onClick={() => navigate("/profile")}
  style={{
    cursor: "pointer",
    fontWeight: "bold",
    color: "#2563eb",
  }}
>
  👤 Prathamesh
</div>
          
          
        </div>

        {/* Statistics */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
            gap: "20px",
            marginBottom: "35px",
          }}
        >
          <StatsCard
            title="PDF Uploaded"
            value={stats.pdfUploads}
            icon="📄"
            color="#2563eb"
          />

          <StatsCard
            title="AI Summaries"
            value={stats.summaries}
            icon="🤖"
            color="#16a34a"
          />

          <StatsCard
            title="AI Quizzes"
            value={stats.quizzes}
            icon="❓"
            color="#9333ea"
          />

          <StatsCard
            title="Chat Questions"
            value={stats.chats}
            icon="💬"
            color="#ea580c"
          />

          <StatsCard
            title="Saved Notes"
            value={stats.notes}
            icon="📝"
            color="#0891b2"
          />
        </div>

        {/* Feature Cards */}
        <div className="cards">

          <FeatureCard
            icon="📄"
            title="Upload PDF"
            description="Upload your study material"
            onClick={() => navigate("/upload")}
          />

          <FeatureCard
            icon="🤖"
            title="AI Summary"
            description="Generate AI Summary"
            onClick={() => navigate("/upload")}
          />

          <FeatureCard
            icon="❓"
            title="AI Quiz"
            description="Generate AI Quiz"
            onClick={() => navigate("/upload")}
          />

          <FeatureCard
            icon="💬"
            title="Chat with PDF"
            description="Ask AI questions"
            onClick={() => navigate("/chat")}
          />

          <FeatureCard
            icon="📝"
            title="My Notes"
            description="View Saved Notes"
            onClick={() => navigate("/notes")}
          />

          <FeatureCard
            icon="📈"
            title="Progress"
            description="Track Learning Progress"
            onClick={() => alert("Coming Soon")}
          />

        </div>
                {/* Recent Activity */}

        <div
          style={{
            background: "white",
            marginTop: "35px",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2>🕒 Recent Activity</h2>

          {stats.history.length === 0 ? (
            <p>No recent activity.</p>
          ) : (
            stats.history.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <span>{item.action}</span>

                <span
                  style={{
                    color: "#64748b",
                    fontSize: "14px",
                  }}
                >
                  {new Date(item.createdAt).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Progress */}

        <div className="progress">
          <h2>📊 Learning Progress</h2>

          <p>Project Completion : 95%</p>

          <div className="bar">
            <div className="fill"></div>
          </div>
        </div>

        {/* Logout */}

                {/* Logout */}

        <div className="logout">
  <button onClick={() => navigate("/login")}>
    🚪 Logout
  </button>
</div>

</div>

</>
);
}

export default Dashboard;