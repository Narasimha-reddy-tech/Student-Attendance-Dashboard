const API_URL = "http://localhost:5000/api/attendance";

export const markAttendance = async (studentId, status) => {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ studentId, status }),
        });
        if (!response.ok) throw new Error("Failed to save attendance");
        return await response.json();
    } catch (error) {
        console.error(error);
    }
};


export const fetchAttendanceSummary = async () => {
    try {
        const response = await fetch("http://localhost:5000/api/attendance/summary");
        if (!response.ok) throw new Error("Failed to fetch summary");
        return await response.json();
    } catch (error) {
        console.error(error);
    }
};

