const express = require("express");
const router = express.Router();

const { generateQuiz } = require("../controllers/quizController");

// POST /api/quiz
router.post("/", generateQuiz);

module.exports = router;