import React from "react";
import AttendanceToggle from "./AttendanceToggle.jsx";
import './StudentCard.css'

const StudentCard = ({ student }) => {
    return (
        <div className="card student-card shadow-sm mb-3">
            <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                    <h5 className="card-title">{student.name}</h5>
                    <p className="card-text mb-1"><strong>Roll No:</strong> {student.rollNo}</p>
                    <p className="card-text mb-0"><strong>Class:</strong> {student.class}</p>
                </div>
                <AttendanceToggle studentId={student._id} />
            </div>
        </div>

    );
};

export default StudentCard;
