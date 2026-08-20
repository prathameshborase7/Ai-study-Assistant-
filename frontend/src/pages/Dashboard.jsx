import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <>
      <Sidebar />

      <div className="dashboard-page">
        <Navbar />

        <main className="dashboard">

          {/* Welcome Header */}
          <section className="welcome-section">
            <div>
              <p className="welcome-small">WELCOME BACK 👋</p>

              <h1>
                Hello, Prathamesh!
              </h1>

              <p className="welcome-text">
                Ready to continue your learning journey today?
              </p>
            </div>

            <div className="student-badge">
              🎓
              <div>
                <strong>Diploma Computer Technology</strong>
                <span>AI Study Assistant</span>
              </div>
            </div>
          </section>


          {/* Status */}
          <section className="system-status">
            <div className="status-icon">✓</div>

            <div>
              <strong>AI Study Assistant is Working Successfully</strong>
              <p>All your learning tools are ready to use.</p>
            </div>

            <span className="online-badge">● Online</span>
          </section>


          {/* Statistics */}
          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon blue">📚</div>
              <div>
                <span>Total PDFs</span>
                <h2>8</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">📝</div>
              <div>
                <span>Quizzes Completed</span>
                <h2>24</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">🎯</div>
              <div>
                <span>Average Score</span>
                <h2>82%</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">🔥</div>
              <div>
                <span>Study Streak</span>
                <h2>7 Days</h2>
              </div>
            </div>

          </section>


          {/* Main Grid */}
          <section className="dashboard-grid">

            {/* Progress */}
            <div className="dashboard-card progress-card">

              <div className="card-header">
                <div>
                  <h2>📊 Learning Progress</h2>
                  <p>Your overall study performance</p>
                </div>

                <span className="percentage">82%</span>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: "82%" }}
                ></div>
              </div>

              <div className="progress-info">
                <span>Current Progress</span>
                <strong>82 / 100</strong>
              </div>

            </div>


            {/* Quick Actions */}
            <div className="dashboard-card">

              <div className="card-header">
                <div>
                  <h2>⚡ Quick Actions</h2>
                  <p>Start learning quickly</p>
                </div>
              </div>

              <div className="quick-actions">

                <button
                  onClick={() => navigate("/upload")}
                  className="quick-btn"
                >
                  <span>📤</span>
                  <div>
                    <strong>Upload PDF</strong>
                    <small>Add new study material</small>
                  </div>
                </button>

                <button
                  onClick={() => navigate("/quiz")}
                  className="quick-btn"
                >
                  <span>📝</span>
                  <div>
                    <strong>Take Quiz</strong>
                    <small>Test your knowledge</small>
                  </div>
                </button>

                <button
                  onClick={() => navigate("/chat")}
                  className="quick-btn"
                >
                  <span>💬</span>
                  <div>
                    <strong>Chat with PDF</strong>
                    <small>Ask AI your questions</small>
                  </div>
                </button>

              </div>

            </div>

          </section>


          {/* Recent Activity */}
          <section className="dashboard-card recent-card">

            <div className="card-header">
              <div>
                <h2>🕒 Recent Activity</h2>
                <p>Your latest learning activities</p>
              </div>

              <button
                className="view-all"
                onClick={() => navigate("/upload")}
              >
                View All →
              </button>
            </div>


            <div className="activity-list">

              <div className="activity">
                <div className="activity-left">
                  <div className="activity-icon">📄</div>

                  <div>
                    <strong>Computer Networks.pdf</strong>
                    <span>PDF uploaded</span>
                  </div>
                </div>

                <small>Today</small>
              </div>


              <div className="activity">
                <div className="activity-left">
                  <div className="activity-icon quiz-icon">📝</div>

                  <div>
                    <strong>AI Quiz Completed</strong>
                    <span>Score: 85%</span>
                  </div>
                </div>

                <small>Yesterday</small>
              </div>


              <div className="activity">
                <div className="activity-left">
                  <div className="activity-icon chat-icon">💬</div>

                  <div>
                    <strong>Chat with PDF</strong>
                    <span>12 questions asked</span>
                  </div>
                </div>

                <small>2 days ago</small>
              </div>

            </div>

          </section>


          {/* Study Tools */}
          <section className="tools-section">

            <div className="section-title">
              <h2>🚀 AI Study Tools</h2>
              <p>Everything you need for smarter learning</p>
            </div>


            <div className="tools-grid">

              <button
                className="tool-card"
                onClick={() => navigate("/summary")}
              >
                <span>🤖</span>
                <h3>AI Summary</h3>
                <p>Get quick and easy summaries from your study material.</p>
                <b>Open Tool →</b>
              </button>


              <button
                className="tool-card"
                onClick={() => navigate("/quiz")}
              >
                <span>🧠</span>
                <h3>AI Quiz</h3>
                <p>Generate intelligent quizzes and test your knowledge.</p>
                <b>Open Tool →</b>
              </button>


              <button
                className="tool-card"
                onClick={() => navigate("/chat")}
              >
                <span>💬</span>
                <h3>Chat with PDF</h3>
                <p>Ask questions and get answers directly from your PDF.</p>
                <b>Open Tool →</b>
              </button>


              <button
                className="tool-card"
                onClick={() => navigate("/notes")}
              >
                <span>📒</span>
                <h3>My Notes</h3>
                <p>Create, save and manage your personal study notes.</p>
                <b>Open Tool →</b>
              </button>

            </div>

          </section>


          {/* Footer */}
          <footer className="dashboard-footer">
            <p>
              🤖 AI Study Assistant • Learn Smarter, Not Harder
            </p>

            <span>
              Final Year Project
            </span>
          </footer>

        </main>
      </div>
    </>
  );
}

export default Dashboard;