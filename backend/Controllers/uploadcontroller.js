const fs = require("fs");
const pdfParse = require("pdf-parse");
const Activity = require("../models/Activity");

const uploadPDF = async (req, res) => {
  try {
    // Check PDF
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file",
      });
    }

    // Read PDF
    const dataBuffer = fs.readFileSync(req.file.path);

    // Extract Text
    const pdfData = await pdfParse(dataBuffer);

    // Get Activity
    let activity = await Activity.findOne();

    if (!activity) {
      activity = await Activity.create({});
    }

    // Update Statistics
    activity.pdfUploads += 1;

    // Save Recent Activity
    activity.history.unshift({
      action: "📄 Uploaded PDF",
    });

    // Keep only last 10 activities
    activity.history = activity.history.slice(0, 10);

    await activity.save();

    console.log("========== PDF TEXT ==========");
    console.log(pdfData.text);
    console.log("==============================");

    res.status(200).json({
      success: true,
      message: "PDF Uploaded Successfully",
      text: pdfData.text,
    });
  } catch (error) {
    console.error("PDF Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  uploadPDF,
};