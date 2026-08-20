const express = require("express");
const Note = require("../models/Note");

const router = express.Router();


// ==========================================
// SAVE NOTE
// POST /api/notes
// ==========================================

router.post("/", async (req, res) => {
  try {
    console.log("📥 Save Note Request:", req.body);

    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
      });
    }

    const newNote = new Note({
      title: title,
      content: content,
    });

    const savedNote = await newNote.save();

    console.log("✅ Note Saved:", savedNote._id);

    res.status(201).json({
      success: true,
      message: "Note saved successfully",
      note: savedNote,
    });

  } catch (error) {
    console.error("❌ Save Note Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to save note",
      error: error.message,
    });
  }
});


// ==========================================
// GET ALL NOTES
// GET /api/notes
// ==========================================

router.get("/", async (req, res) => {
  try {
    console.log("📤 Fetching Notes...");

    const notes = await Note.find()
      .sort({ createdAt: -1 });

    console.log("📝 Total Notes:", notes.length);

    res.status(200).json({
      success: true,
      count: notes.length,
      notes: notes,
    });

  } catch (error) {
    console.error("❌ Get Notes Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch notes",
      error: error.message,
    });
  }
});


// ==========================================
// DELETE NOTE
// DELETE /api/notes/:id
// ==========================================

router.delete("/:id", async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(
      req.params.id
    );

    if (!deletedNote) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    console.log("🗑️ Deleted Note:", req.params.id);

    res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });

  } catch (error) {
    console.error("❌ Delete Note Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete note",
      error: error.message,
    });
  }
});


module.exports = router;