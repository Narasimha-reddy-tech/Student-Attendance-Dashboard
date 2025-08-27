import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import AttendanceSummaryPage from "./pages/AttendanceSummaryPage.jsx";
import StudentListPage from "./pages/StudentListPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";

const PrivateRoute = ({ children, isLoggedIn }) => {
    return isLoggedIn ? children : <Navigate to="/login" replace />;
};

const Navbar = ({ onLogout }) => {
    const user = JSON.parse(localStorage.getItem("user"));
    return (
        <nav className="mb-4 d-flex justify-content-between align-items-center">
            <ul className="nav">
                <li className="nav-item">
                    <Link to="/" className="nav-link text-primary fw-bold">Student List</Link>
                </li>
                <li className="nav-item">
                    <Link to="/summary" className="nav-link text-primary fw-bold">Attendance Summary</Link>
                </li>
            </ul>
            <div className="d-flex align-items-center">
                {user && <span className="me-3">Welcome, {user.email}</span>}
                <button className="btn btn-outline-danger" onClick={onLogout}>Logout</button>
            </div>
        </nav>
    );
};

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const loggedIn = localStorage.getItem("isLoggedIn") === "true";
        setIsLoggedIn(loggedIn);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("user");
        setIsLoggedIn(false);
    };

    return (
        <Router>
            <div className="p-4 bg-light">
                {isLoggedIn && <Navbar onLogout={handleLogout} />}
                <Routes>
                    <Route
                        path="/login"
                        element={
                            isLoggedIn ? <Navigate to="/" replace /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />
                        }
                    />
                    <Route
                        path="/"
                        element={
                            <PrivateRoute isLoggedIn={isLoggedIn}>
                                <StudentListPage />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/summary"
                        element={
                            <PrivateRoute isLoggedIn={isLoggedIn}>
                                <AttendanceSummaryPage />
                            </PrivateRoute>
                        }
                    />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
