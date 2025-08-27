# Student Attendance Dashboard (MERN Stack)

A simple **Student Attendance Dashboard** that allows teachers to log in, add students, mark attendance, and view attendance summary. Built with **React**, **Node.js**, **Express**, and **MongoDB**.  

---

## Features

- Teacher login
- Post and Get students dynamically
- Mark student attendance (**Present / Absent**) and save to MongoDB
- Attendance summary with dynamic cards and charts
- Responsive design with reusable React components

---

## Tech Stack

- **Frontend:** React.js, Bootstrap, CSS3  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB, Mongoose  
- **Charts:** Recharts (for attendance summary)

---

## 📂 Project Structure

frontend/
├─ src/components/ # Reusable components (StudentCard, Button, Input)
├─ src/pages/ # Pages (LoginPage, StudentListPage, AttendanceSummaryPage)
├─ src/api/ # API helper functions
└─ App.jsx

backend/
├─ models/ # MongoDB schemas (Student.js, Attendance.js)
├─ routes/ # Express routes (studentRoutes.js, attendance.js)
├─ controllers/ # Route logic
└─ server.js

---

## ⚙️ Setup Instructions

### Backend
1. Navigate to backend folder:
``` bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a .env file:
```bash
MONGO_URI=<Your MongoDB URI>
PORT=5000
```

4. Start the backend server:
```bash
npm run dev
```

### Frontend

1. Navigate to the frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm run dev
```

🚀 Usage

Login with any email/password.

Add students via the Add Student form.

Mark attendance using Present / Absent toggles.

View attendance summary with total students, present, and absent counts.


📂 API Endpoints

Students:
1. GET /api/students → fetch all students
2. POST /api/students → add a new student

Attendance:
1. POST /api/attendance → mark attendance
2. GET /api/attendance/summary → get attendance summary
