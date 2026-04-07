const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const User = require("./models/User");
const Application = require("./models/Application");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // Serve uploaded resumes

// MongoDB Connect
mongoose.connect("mongodb://127.0.0.1:27017/princeDB")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// ---------- Multer Setup for Resume Upload ----------
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // save in uploads folder
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });

// ---------- Registration API ----------
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.status(200).json({ message: "User Registered ✅" });
  } catch (err) {
    res.status(500).json({ error: "Error ❌" });
  }
});

// ---------- Job Apply API ----------
app.post("/apply", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, gender, dob, experience, coverLetter, interviewDate, location } = req.body;
    const resumePath = req.file ? req.file.path : null;

    const newApplication = new Application({
      name, email, gender, dob, experience, coverLetter, interviewDate, location, resume: resumePath
    });

    await newApplication.save();
    res.status(200).json({ message: "Application Submitted ✅" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error ❌" });
  }
});

// Start Server
app.listen(5000, () => console.log("Server running on port 5000 🚀"));