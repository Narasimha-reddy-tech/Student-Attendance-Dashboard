import React, { useState } from "react";
import Button from "./Button.jsx";
import { markAttendance } from "../api/attendanceApi.js";
import './AttendanceToggle.css'

const AttendanceToggle = ({ studentId }) => {
    const [isPresent, setIsPresent] = useState(false);

    const toggleAttendance = async () => {
        const newStatus = isPresent ? "Absent" : "Present";
        setIsPresent(!isPresent);

        // Call backend
        await markAttendance(studentId, newStatus);
    };

    return (
        <Button
            onClick={toggleAttendance}
            className={`attendance-btn ${isPresent ? "present-btn" : "absent-btn"}`}
        >
            {isPresent ? "Present" : "Absent"}
        </Button>
    );
};

export default AttendanceToggle;
