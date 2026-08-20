import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import UploadPDF from "./pages/UploadPDF";
import Summary from "./pages/Summary";
import Quiz from "./pages/Quiz";
import Chat from "./pages/Chat";
import MyNotes from "./pages/MyNotes";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>

      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Upload PDF */}
      <Route path="/upload" element={<UploadPDF />} />

      {/* AI Summary */}
      <Route path="/summary" element={<Summary />} />

      {/* AI Quiz */}
      <Route path="/quiz" element={<Quiz />} />

      {/* Chat */}
      <Route path="/chat" element={<Chat />} />

      {/* Notes */}
      <Route path="/notes" element={<MyNotes />} />

      {/* Profile */}
      <Route path="/profile" element={<Profile />} />

    </Routes>
  );
}

export default App;