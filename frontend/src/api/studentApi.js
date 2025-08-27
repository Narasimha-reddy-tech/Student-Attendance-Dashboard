const API_URL = "http://localhost:5000/api/students";

export const fetchStudents = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Failed to fetch students");
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return [];
    }
};  