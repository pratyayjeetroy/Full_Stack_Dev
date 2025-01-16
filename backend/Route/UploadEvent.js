import express from "express";
import multer from "multer";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import Event from "../models/eventSchema.js";
import CoverEvent from "../models/coverSchema.js";

const router = express.Router();

// Multer configuration for event images
const eventStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/event");
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});
const eventUpload = multer({ storage: eventStorage });

// Multer configuration for cover images
const coverStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/cover");
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});
const coverUpload = multer({ storage: coverStorage });

// Route for uploading event images
router.post("/api/uploadevent", eventUpload.single("image"), async (req, res) => {
  try {
    const { name, date, location, content } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: "Image file is required" });
    }

    const newEvent = new Event({
      name,
      date,
      location,
      content,
      path: req.file.path,
    });

    await newEvent.save();

    res.status(200).json({ message: "Event image uploaded successfully", event: newEvent });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to upload event image" });
  }
});

// Route for uploading cover images
router.post("/api/uploadcover", coverUpload.single("coverImage"), async (req, res) => {
  try {
    const { name,date } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: "Cover image file is required" });
    }

    const newCoverEvent = new CoverEvent({
      name,
      date,
      path: req.file.path,
    });

    await newCoverEvent.save();

    res.status(200).json({ message: "Cover image uploaded successfully", coverEvent: newCoverEvent });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to upload cover image" });
  }
});
router.get("/api/coverevents", async (req, res) => {
    try {
      const coverEvents = await CoverEvent.find({});
      res.status(200).json(coverEvents);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cover events" });
    }
  });
  router.get("/api/events", async (req, res) => {
    const { name, date } = req.query;
    try {
      const eventDetails = await Event.find({ name, date });
      if (!eventDetails) {
        return res.status(404).json({ error: "Event not found" });
      }
      res.status(200).json(eventDetails);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch event details" });
    }
  });

export default router;
