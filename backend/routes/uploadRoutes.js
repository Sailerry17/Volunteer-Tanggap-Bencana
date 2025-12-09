const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

// Folder upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "my-upload/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Upload endpoint
router.post("/", upload.single("file"), (req, res) => {
  res.json({ message: "File uploaded", file: req.file });
});

module.exports = router;
