import mongoose from 'mongoose';

const covereventSchema = new mongoose.Schema({
  name: String,
  date: { type: String, required: true }, // YYYY-MM-DD format

  path: { type: String, required: true }, 

});

export default mongoose.model('CoverEvent', covereventSchema);
