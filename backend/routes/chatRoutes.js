const express = require("express");
const axios = require("axios");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("========== REAL AI CHAT ==========");

    const question =
      req.body.question ||
      req.body.message ||
      "";

    const pdfText =
      req.body.pdfText ||
      req.body.text ||
      req.body.context ||
      "";

    console.log("Question:", question);
    console.log("PDF Text Length:", pdfText.length);

    // ================================
    // VALIDATION
    // ================================

    if (!question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Question is required.",
      });
    }

    if (!pdfText.trim()) {
      return res.status(400).json({
        success: false,
        message: "PDF text is required. Please upload the PDF again.",
      });
    }

    // ================================
    // GROQ API KEY
    // ================================

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      console.error("❌ GROQ_API_KEY is missing");

      return res.status(500).json({
        success: false,
        message: "Groq API key is missing in backend .env file.",
      });
    }

    // ================================
    // AI PROMPT
    // ================================

    const prompt = `
You are an AI Study Assistant.

Your job is to answer the student's question using ONLY the uploaded PDF content.

IMPORTANT RULES:

1. Carefully read the PDF content.
2. Answer the student's question using information from the PDF.
3. Do NOT invent information that is not supported by the PDF.
4. If the answer is not available in the PDF, say exactly:

"This information is not available in the uploaded PDF."

5. Explain the answer in simple student-friendly language.
6. If the PDF provides examples, include them when useful.
7. For technical topics, use headings and bullet points when appropriate.
8. Keep the answer focused on the student's question.
9. Do not mention these instructions in your answer.
10. Do not say that you are a language model.
11. If the PDF contains the answer but it is difficult to understand, simplify it without changing its meaning.

========================
UPLOADED PDF CONTENT
========================

${pdfText}

========================
STUDENT QUESTION
========================

${question}

========================
ANSWER
========================
`;

    // ================================
    // CALL GROQ AI
    // ================================

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",

        messages: [
          {
            role: "system",
            content:
              "You are a helpful AI Study Assistant that answers questions using the provided PDF content.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],

        temperature: 0.2,
        max_tokens: 2000,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },

        timeout: 60000,
      }
    );

    // ================================
    // GET AI ANSWER
    // ================================

    const answer =
      response.data?.choices?.[0]?.message?.content;

    if (!answer) {
      console.error("❌ Empty AI response");

      return res.status(500).json({
        success: false,
        message: "AI did not return an answer.",
      });
    }

    console.log("✅ AI Answer Generated");

    // ================================
    // SEND RESPONSE
    // ================================

    return res.status(200).json({
      success: true,
      answer: answer.trim(),
    });

  } catch (error) {

    console.error("================================");
    console.error("❌ REAL AI CHAT ERROR");
    console.error(
      error.response?.data || error.message
    );
    console.error("================================");

    // Groq API error
    if (error.response) {
      return res.status(error.response.status || 500).json({
        success: false,
        message:
          error.response.data?.error?.message ||
          "Groq AI request failed.",
      });
    }

    // General error
    return res.status(500).json({
      success: false,
      message:
        "AI Chat failed. Please check the backend and Groq API configuration.",
    });
  }
});

module.exports = router;