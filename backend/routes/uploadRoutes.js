const express = require("express");
const router = express.Router();

const multer = require("multer");
const path = require("path");

const { uploadPDF } = require("../controllers/uploadController");

// Storage Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../uploads"));
  },

  filename: function (req, file, cb) {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

// Only PDF Allowed
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed"), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
});

// Upload Route
router.post("/", (req, res, next) => {
  upload.single("pdf")(req, res, function (err) {
    if (err) {
      console.log("Multer Error:", err);
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    next();
  });
}, uploadPDF);

module.exports = router;