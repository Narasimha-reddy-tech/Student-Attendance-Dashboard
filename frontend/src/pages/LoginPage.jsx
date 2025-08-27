import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import "./LoginPage.css";

const LoginPage = ({ setIsLoggedIn }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        // email/password
        const userData = { email, password };
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("isLoggedIn", "true");

        // Update App state
        if (setIsLoggedIn) setIsLoggedIn(true);

        navigate("/"); // redirect to Student List
    };

    return (
        <div className="login-container">
            <div className="login-card shadow-sm">
                <h2 className="login-heading">Teacher Login</h2>
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="mb-3">
                        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <Button type="submit" className="btn btn-primary w-100">Login</Button>
                </form>
            </div>
        </div>
    );

};

export default LoginPage;
