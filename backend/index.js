import dotenv from "dotenv";
dotenv.config(); 

import mongoose from "mongoose";
import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import cors from "cors";
import UploadRoute from './Route/UploadRoute.js';
// const uploadEvent = require('./Route/UploadEvent.js');
import auth_token from './Route/auth_token.js';
import uploadEvent from './Route/UploadEvent.js';
import UploadPressRoute from "./Route/UploadPressRoute.js";


// Define file path and directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsDir = path.join(__dirname, "uploads");
const uploadsDirPress = path.join(__dirname, "uploads/press");

// Check if the uploads directory exists, if not, create it
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

if (!fs.existsSync(uploadsDirPress)) {
  fs.mkdirSync(uploadsDirPress, { recursive: true });
}

const app = express();
const port = 5050;

// Set up CORS (restrict in production)
app.use(cors({ origin: "*" })); // Adjust origin in production
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Use express built-in body parsers
app.use(express.json({ limit: "50mb" }));  // JSON body limit
app.use(express.urlencoded({ limit: "50mb", extended: true })); // URL-encoded body limit

// Set up the routes
app.use("/api", UploadRoute);

// MongoDB URI from environment variable
const DB_URI = process.env.MONGO_URI;

// Connect to MongoDB
mongoose
  .connect(DB_URI)
  .then(() => {
    console.log("Connected to MongoDB");

    // Start the Express server
    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

  // app.use("/auth", uploadEvent);
  app.use('/auth',auth_token)
  app.use('/upload',uploadEvent)
  app.use('/pressupload',UploadPressRoute)

