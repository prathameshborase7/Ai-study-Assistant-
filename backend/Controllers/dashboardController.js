const Activity = require("../models/Activity");
const Note = require("../models/Note");

const getDashboardStats = async (req, res) => {
  try {
    let activity = await Activity.findOne();

    if (!activity) {
      activity = await Activity.create({});
    }

    const notesCount = await Note.countDocuments();

    res.status(200).json({
      pdfUploads: activity.pdfUploads,
      summaries: activity.summaries,
      quizzes: activity.quizzes,
      chats: activity.chats,
      notes: notesCount,

      // Recent Activity
      history: activity.history || [],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
    });
  }
};

module.exports = {
  getDashboardStats,
};