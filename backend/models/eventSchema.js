import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  name: String,
  date: { type: String, required: true }, // YYYY-MM-DD format
  location: String,
  content: String,
  path: { type: String, required: true }, 

});

export default mongoose.model('Event', eventSchema);
