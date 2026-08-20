const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// ================================
// LOAD ENVIRONMENT VARIABLES
// ================================

dotenv.config();


// ================================
// IMPORT ROUTES
// ================================

const userRoutes = require("./routes/userRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const summaryRoutes = require("./routes/summaryRoutes");
const quizRoutes = require("./routes/quizRoutes");
const chatRoutes = require("./routes/chatRoutes");
const notesRoutes = require("./routes/notesRoutes");


// ================================
// CREATE EXPRESS APP
// ================================

const app = express();


// ================================
// CORS
// ================================

// Development मध्ये Vite कोणत्याही localhost port वर
// चालू असेल तरी request allow होईल.

app.use(
  cors({
    origin: function (origin, callback) {
      // Postman / server-to-server requests
      if (!origin) {
        return callback(null, true);
      }

      // Allow localhost development
      if (
        origin.startsWith("http://localhost:") ||
        origin.startsWith("http://127.0.0.1:")
      ) {
        return callback(null, true);
      }

      return callback(null, false);
    },

    credentials: true,
  })
);


// ================================
// BODY PARSER
// ================================

app.use(
  express.json({
    limit: "20mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "20mb",
  })
);


// ================================
// BASIC TEST ROUTES
// ================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Study Assistant Backend is Running 🚀",
  });
});


app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Backend Connected Successfully!",
  });
});


// ================================
// API ROUTES
// ================================

// User Login / Signup
app.use("/api/users", userRoutes);


// PDF Upload
app.use("/api/upload", uploadRoutes);


// AI Summary
app.use("/api/summary", summaryRoutes);


// AI Quiz
app.use("/api/quiz", quizRoutes);


// Chat with PDF
app.use("/api/chat", chatRoutes);


// Notes
app.use("/api/notes", notesRoutes);


// ================================
// 404 ROUTE
// ================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});


// ================================
// GLOBAL ERROR HANDLER
// ================================

app.use((err, req, res, next) => {
  console.error("================================");
  console.error("SERVER ERROR:");
  console.error(err);
  console.error("================================");

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message,
  });
});


// ================================
// MONGODB CONNECTION
// ================================

const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb://127.0.0.1:27017/ai-study-assistant";


mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.error(
      "❌ MongoDB Connection Error:",
      error.message
    );
  });


// ================================
// START SERVER
// ================================

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log("================================");
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log("================================");
});