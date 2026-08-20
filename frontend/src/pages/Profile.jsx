import { useNavigate } from "react-router-dom";
import "../styles/Profile.css";

function Profile() {
  const navigate = useNavigate();

  return (
    <div className="profile-page">

      <div className="profile-card">

        <div className="profile-image">
          👤
        </div>

        <h1>Prathamesh Borase</h1>

        <p className="email">
          📧 prathamesh@example.com
        </p>

        <div className="profile-info">

          <div className="info-box">
            <strong>🎓 Course</strong>
            <p>Diploma Computer Technology</p>
          </div>

          <div className="info-box">
            <strong>🏫 College</strong>
            <p>K.K. Wagh Polytechnic, Nashik</p>
          </div>

          <div className="info-box">
            <strong>💻 Skills</strong>
            <p>React • Node.js • MongoDB • Express</p>
          </div>

          <div className="info-box">
            <strong>📝 About Me</strong>
            <p>
              I am building an AI Study Assistant project
              using the MERN Stack and AI APIs.
            </p>
          </div>

        </div>

        <div className="buttons">

          <button className="edit-btn">
            ✏ Edit Profile
          </button>

          <button className="save-btn">
            💾 Save
          </button>

        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          ⬅ Back to Dashboard
        </button>

      </div>

    </div>
  );
}

export default Profile;