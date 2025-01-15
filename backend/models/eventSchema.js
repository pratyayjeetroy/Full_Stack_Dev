const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    name: String,
    date: String,
    location: String,
    content: String,
    images: [String], // Array of image URLs
    coverImage: String, // URL for cover image
  });
  
  module.exports = mongoose.model('event', eventSchema);