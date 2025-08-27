import React, { useState, useEffect } from "react";
import { fetchStudents } from "../api/studentApi.js";
import StudentCard from "../components/StudentCard.jsx";
import "./StudentListPage.css";

const StudentListPage = () => {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [rollNo, setRollNo] = useState("");
    const [studentClass, setStudentClass] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {
        const data = await fetchStudents();
        setStudents(data);
    };

    const handleAddStudent = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("http://localhost:5000/api/students", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, rollNo, class: studentClass }),
            });

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.message || "Failed to add student");
            }

            const newStudent = await res.json();
            setStudents([...students, newStudent]); // update list
            setName("");
            setRollNo("");
            setStudentClass("");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <h1 className="student-heading">Student Attendance</h1>

            {/* Add Student Form */}
            <div className="card mb-4 p-3">
                <h4>Add New Student</h4>
                {error && <p className="text-danger">{error}</p>}
                <form onSubmit={handleAddStudent} className="row g-3">
                    <div className="col-md-4">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="col-md-4">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Roll No"
                            value={rollNo}
                            onChange={(e) => setRollNo(e.target.value)}
                            required
                        />
                    </div>
                    <div className="col-md-4">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Class"
                            value={studentClass}
                            onChange={(e) => setStudentClass(e.target.value)}
                            required
                        />
                    </div>
                    <div className="col-12">
                        <button type="submit" className="btn btn-success" disabled={loading}>
                            {loading ? "Adding..." : "Add Student"}
                        </button>
                    </div>
                </form>
            </div>

            {/* Students List */}
            <div className="row g-4">
                {students.map((student) => (
                    <div key={student._id} className="col-12 col-md-6 col-lg-4">
                        <StudentCard student={student} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentListPage;
