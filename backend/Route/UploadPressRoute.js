import express from "express";
import multer from "multer";
import mongoose from "mongoose";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define Mongoose Schema
const ImageSchema = new mongoose.Schema({
  date: { type: String, required: true }, // YYYY-MM-DD format
  categories: { type: [String], required: true },
  title: { type: String, required: true },
  url: { type: String, required: true },
  path: { type: String, required: true },
});

const Image = mongoose.model("press", ImageSchema);

const router = express.Router();

// Multer setup for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/press");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}${ext}`);
  },
});

const upload = multer({ storage });

router.post("/uploadpic", upload.single("image"), async (req, res) => {
  try {
    const { date, categories, title, url } = req.body;
    console.log("date: ", date)
    
    // Validate date
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ error: "Invalid date format. Use YYYY-MM-DD." });
    }

    // console.log(categories)
    const category = categories.split(",").map(category => category.trim());

    // console.log(categories);

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded." });
    }

    const timestamp = Date.now();
    const uniqueFilename = `${timestamp}-${uuidv4()}${path.extname(
      req.file.originalname
    )}`;
    const imagePath = `/uploads/press/${uniqueFilename}`;

    const filePath = path.join(process.cwd(), "uploads/press", uniqueFilename);
    fs.renameSync(req.file.path, filePath);
   
    const newImage = new Image({
      date,
      categories: category,
      path: imagePath,
      title: title,
      url: url,
    });

    await newImage.save();

    res.status(200).json({
      message: "Image uploaded and metadata saved successfully.",
      image: newImage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error. Please try again later." });
  }
});

router.get("/images", async (req, res) => {
  try {
    const images = await Image.find();
    res.status(200).json({ images });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error. Please try again later." });
  }
});

export default router;
