const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  name: String,
  email: String,
  gender: String,
  dob: Date,
  experience: String,
  coverLetter: String,
  interviewDate: Date,
  location: String,
  resume: String, // store file path
}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);