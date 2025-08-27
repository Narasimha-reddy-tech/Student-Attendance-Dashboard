const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config(); // Loading environment variables from .env file

const app = express();

// Middleware
app.use(cors());  // enabling cors 
app.use(express.json()); // parsing 

const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

const attendanceRoutes = require("./routes/attendance.js");
app.use("/api/attendance", attendanceRoutes);



// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
