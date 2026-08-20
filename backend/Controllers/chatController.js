const axios = require("axios");

const chatWithPDF = async (req, res) => {
  try {
    const { question, pdfText } = req.body;

    if (!question) {
      return res.status(400).json({
        answer: "Please enter a question.",
      });
    }

    if (!pdfText) {
      return res.status(400).json({
        answer: "No PDF content available.",
      });
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        answer: "Groq API key is missing in .env file.",
      });
    }

    const prompt = `
You are an AI Study Assistant.

Your job is to answer the student's question ONLY using the uploaded PDF content.

IMPORTANT RULES:
1. Use the PDF content as the main source.
2. Give a simple and clear explanation.
3. If the answer is not present in the PDF, say:
   "This information is not available in the uploaded PDF."
4. Do not invent information.
5. Use examples when they help.
6. For study questions, explain in student-friendly language.

UPLOADED PDF CONTENT:
${pdfText}

STUDENT QUESTION:
${question}

ANSWER:
`;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful AI Study Assistant. Answer based only on the provided PDF.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 1500,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
      }
    );

    const answer =
      response.data?.choices?.[0]?.message?.content ||
      "Sorry, I could not generate an answer.";

    res.json({
      answer,
    });
  } catch (error) {
    console.error(
      "Chat Controller Error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      answer:
        "AI response failed. Please check your Groq API key and backend.",
    });
  }
};

module.exports = {
  chatWithPDF,
};