import express from "express";
import multer from "multer";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid"; // Import uuid for generating unique IDs

// Get __dirname for ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define Mongoose Schema
const ImageSchema = new mongoose.Schema({
  date: { type: String, required: true }, // YYYY-MM-DD format
  categories: { type: [String], required: true }, // List of strings
  path: { type: String, required: true }, // Path to the image
});

const Image = mongoose.model("Image", ImageSchema);

const router = express.Router();

// Multer setup for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "uploads")); // Save in the 'uploads' folder
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now(); // Get the current timestamp in milliseconds
    const uniqueFilename = `${timestamp}-${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueFilename);
  },
});

const upload = multer({ storage });

// Route to handle file upload and metadata saving
router.post("/uploadpic", upload.single("image"), async (req, res) => {
  try {
    const { date, categories } = req.body;

    // Validate date
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ error: "Invalid date format. Use YYYY-MM-DD." });
    }

    // Validate categories
    if (!Array.isArray(categories)) {
      return res.status(400).json({ error: "Categories must be an array of strings." });
    }

    // Check if file is uploaded
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded." });
    }

    const imagePath = path.join("uploads", req.file.filename);

    // Save metadata in MongoDB
    const newImage = new Image({
      date,
      categories,
      path: imagePath,
    });

    await newImage.save();

    res.status(201).json({
      message: "Image uploaded and metadata saved successfully.",
      image: newImage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error. Please try again later." });
  }
});

export default router;
