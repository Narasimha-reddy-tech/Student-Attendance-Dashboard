const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance.js");

// POST /api/attendance
router.post("/", async (req, res) => {
  try {
    const { studentId, status } = req.body;

    if (!studentId || !status) return res.status(400).json({ message: "Missing studentId or status" });

    const attendance = new Attendance({ studentId, status });
    await attendance.save();

    res.status(201).json({ message: "Attendance saved", attendance });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// GET /api/attendance/summary
router.get("/summary", async (req, res) => {
  try {
    // Fetch all attendance records
    const attendanceRecords = await Attendance.find();

    // Group by studentId
    const summary = {};
    attendanceRecords.forEach(record => {
      if (!summary[record.studentId]) {
        summary[record.studentId] = { present: 0, absent: 0 };
      }
      if (record.status === "Present") summary[record.studentId].present++;
      else summary[record.studentId].absent++;
    });

    res.json(summary);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
