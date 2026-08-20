require("dotenv").config();

const Groq = require("groq-sdk");
const Activity = require("../models/Activity");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const generateSummary = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "PDF text is required",
      });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content:
            "You are an AI Study Assistant. Summarize study material in simple bullet points.",
        },
        {
          role: "user",
          content: `Summarize this PDF:\n\n${text}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    const summary = completion.choices[0].message.content;

    let activity = await Activity.findOne();

    if (!activity) {
      activity = await Activity.create({});
    }

    activity.summaries += 1;

    activity.history.unshift({
      action: "🤖 Generated AI Summary",
    });

    activity.history = activity.history.slice(0, 10);

    await activity.save();

    res.status(200).json({
      success: true,
      summary,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to generate summary",
    });
  }
};

module.exports = {
  generateSummary,
};