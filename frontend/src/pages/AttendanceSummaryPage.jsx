import React, { useEffect, useState } from "react";
import { fetchAttendanceSummary } from "../api/attendanceApi.js";
import { fetchStudents } from "../api/studentApi.js";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import "./AttendanceSummaryPage.css"; 

const AttendanceSummaryPage = () => {
    const [chartData, setChartData] = useState([]);
    const [students, setStudents] = useState([]);
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    const [totalPresent, setTotalPresent] = useState(0);
    const [totalAbsent, setTotalAbsent] = useState(0);

    useEffect(() => {
        const getData = async () => {
            setLoading(true);
            try {
                const studentsData = await fetchStudents();
                setStudents(studentsData);

                const summaryData = await fetchAttendanceSummary();
                setSummary(summaryData);

                let summaryMap = {};
                if (Array.isArray(summaryData)) {
                    summaryData.forEach((item) => {
                        summaryMap[item.studentId] = {
                            present: item.present || 0,
                            absent: item.absent || 0,
                        };
                    });
                } else if (typeof summaryData === "object" && summaryData !== null) {
                    summaryMap = summaryData;
                }

                const chartArray = studentsData.map((student) => {
                    const s = summaryMap[student._id] || { present: 0, absent: 0 };
                    return { name: student.name, Present: s.present, Absent: s.absent };
                });

                setChartData(chartArray);

                // Calculate totals
                let totalP = 0,
                    totalA = 0;
                chartArray.forEach((s) => {
                    totalP += s.Present;
                    totalA += s.Absent;
                });
                setTotalPresent(totalP);
                setTotalAbsent(totalA);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        getData();
    }, []);

    if (loading) return <div className="text-center mt-5">Loading...</div>;

    return (
        <div className="container mt-4">
            <h1 className="attendance-heading">Attendance Summary</h1>


            {/* Summary Cards */}
            <div className="row mb-4">
                <div className="col-md-4 mb-3">
                    <div className="card summary-card">
                        <div className="card-body text-center">
                            <h5 className="card-title">Total Students</h5>
                            <p className="card-number">{students.length}</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card summary-card present-card">
                        <div className="card-body text-center">
                            <h5 className="card-title">Total Present</h5>
                            <p className="card-number">{totalPresent}</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card summary-card absent-card">
                        <div className="card-body text-center">
                            <h5 className="card-title">Total Absent</h5>
                            <p className="card-number">{totalAbsent}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chart */}
            <div className="card p-3 mb-4">
                <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="Present" fill="#28a745" radius={[5, 5, 0, 0]} />
                        <Bar dataKey="Absent" fill="#dc3545" radius={[5, 5, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
};

export default AttendanceSummaryPage;
