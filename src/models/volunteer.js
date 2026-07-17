const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  age: String,
  occupation: String,
  location: String,
  skills: [String],
  interests: [String],
  availability: String,
  experience: String,
  motivation: String,
  joinedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Volunteer", volunteerSchema);