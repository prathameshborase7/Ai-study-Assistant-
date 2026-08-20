const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    user: {
      type: String,
      default: "Prathamesh",
    },

    pdfUploads: {
      type: Number,
      default: 0,
    },

    summaries: {
      type: Number,
      default: 0,
    },

    quizzes: {
      type: Number,
      default: 0,
    },

    chats: {
      type: Number,
      default: 0,
    },

    history: [
      {
        action: {
          type: String,
        },

        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Activity", activitySchema);