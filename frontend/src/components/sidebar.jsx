import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaFileUpload,
  FaRobot,
  FaQuestionCircle,
  FaComments,
  FaStickyNote,
  FaUser,
} from "react-icons/fa";

import "../styles/sidebar.css";

function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: <FaHome /> },
    { name: "Upload PDF", path: "/upload", icon: <FaFileUpload /> },
    { name: "AI Summary", path: "/summary", icon: <FaRobot /> },
    { name: "AI Quiz", path: "/quiz", icon: <FaQuestionCircle /> },
    { name: "Chat with PDF", path: "/chat", icon: <FaComments /> },
    { name: "My Notes", path: "/notes", icon: <FaStickyNote /> },
    { name: "Profile", path: "/profile", icon: <FaUser /> },
  ];

  return (
    <div className="sidebar">

      <div className="logo">
        🤖 AI Study
        <br />
        Assistant
      </div>

      <ul>

        {menu.map((item) => (

          <li
            key={item.name}
            className={location.pathname === item.path ? "active" : ""}
          >

            <Link to={item.path}>
              {item.icon}
              <span>{item.name}</span>
            </Link>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default Sidebar;