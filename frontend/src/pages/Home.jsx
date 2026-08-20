import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial",
      }}
    >
      <h1>🤖 AI Study Assistant</h1>

      <p>Upload PDF • AI Summary • Quiz Generator • Chat with PDF</p>

      <div style={{ marginTop: "30px" }}>
        <Link to="/login">
          <button
            style={{
              padding: "10px 20px",
              marginRight: "15px",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </Link>

        <Link to="/signup">
          <button
            style={{
              padding: "10px 20px",
              cursor: "pointer",
            }}
          >
            Signup
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;