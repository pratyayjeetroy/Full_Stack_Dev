const express = require('express');
const router = express.Router();
const multer = require('multer');
const bodyParser = require('body-parser');
const path = require('path');
router.use(express.json()); // Ensure this is at the start of the file for body parsing
const Event = require("../models/eventSchema.js");
router.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve uploaded files

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads'); // Save files in the "uploads" directory
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
  },
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    // Optional: Validate file types (e.g., only allow images)
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed'), false);
    }
    cb(null, true);
  }
});

// API endpoint for adding an event
router.post('/add-event', upload.fields([{ name: 'images', maxCount: 10 }, { name: 'coverImage', maxCount: 1 }]), async (req, res) => {
  try {
    const { name, date, location, content } = req.body;

    // Validate incoming fields
    if (!name || !date || !location || !content) {
      return res.status(400).send({ success: false, message: 'Missing required fields' });
    }

    // Handle images: Multer stores files as an array in req.files['images']
    const images = req.files['images'] ? req.files['images'].map(file => `/uploads/${file.filename}`) : [];

    // Handle cover image: Multer stores the cover image in req.files['coverImage']
    const coverImage = req.files['coverImage'] && req.files['coverImage'][0] ? `/uploads/${req.files['coverImage'][0].filename}` : null;

    // Create a new event and save it to the database
    const newEvent = new Event({ name, date, location, content, images, coverImage });
    await newEvent.save();

    res.status(201).send({ success: true, message: 'Event added successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).send({ success: false, message: 'Failed to add event', error: err.message });
  }
});

// API endpoint for fetching events
router.get('/get-events', async (req, res) => {
  try {
    const events = await Event.find();
    res.status(200).send(events);
  } catch (err) {
    res.status(500).send({ success: false, message: 'Failed to fetch events', error: err.message });
  }
});

module.exports = router;
