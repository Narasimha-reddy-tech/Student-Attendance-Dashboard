const mongoose = require("mongoose");

// Define Student schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    rollNo: {
        type: String,
        required: true,
        unique: true
    },
    class: {
        type: String,
        required: true
    }
}, {
    timestamps: true // for createdAt and updatedAt
});

const Student = mongoose.model("Student", studentSchema);  // collection: student
module.exports = Student;
