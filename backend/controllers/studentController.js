const Student = require("../models/Student");

// Get all students
const getStudents = async (req, res) => {
  try {
    const students = await Student.find(); // fetch all students from DB
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Error fetching students", error });
  }
};

// Add a new student
const addStudent = async (req, res) => {
  try {
    const { name, rollNo, class: studentClass } = req.body;
    const student = new Student({ name, rollNo, class: studentClass });
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: "Error adding student", error });
  }
};

module.exports = { getStudents, addStudent };
