import React from 'react';
import './Headerold.css';
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext"; // import your Auth hook

import { 
    Phone, 
    Mail, 
    Clock
} from 'lucide-react';
  
const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();  // from AuthContext

    const goBack = () => {
        if (window.history.length > 2) {
            navigate(-1);
        } else {
            navigate("/");
        }
    };

    const goForward = () => {
        navigate(1);
    };

    const showBackButton = location.pathname !== "/";

    return (
    <>
    <header className="header-container">

        <div className="top-bar">
            <div className="flex items-center">
                <Phone className="w-4 h-4 mr-1" />
                +91-233-2123456
            </div>
            <div className="flex items-center">
                <Mail className="w-4 h-4 mr-1" />
                info@janasevaarogyakendra.com
            </div>
            <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                24/7 Emergency Services
            </div>
            <div className="language-switcher">
                <span role="img" aria-label="English">🇺🇸</span> 
                <strong>English</strong> &nbsp;&nbsp;
                <span role="img" aria-label="Marathi">🇮🇳</span> 
                Marathi
            </div>   
        </div>
    </header>

    <div className="header-content1">
        <div className="logo-section1">
            <img src='/jsvm-logo.png' className="logo1" alt="Janseva Vishwasth Mandal Logo" />
        </div>
                
        <button className="mobile-menu1" id="mobileMenu">☰</button>
                
        <div className="title-section1">
            <h1 className="main-title1">Janseva Vishwast Mandal, Madhavnagar</h1>
            <p className="subtitle1">न त्वं कामये राज्यं न स्वर्गं न अपुनर्भवम्। कामये दुःखतप्तानां प्राणिनामार्तिनाशनम्॥</p>
        </div>

        <div className="auth-buttons1">
            {user ? (
                <>
                    <span className="welcome-text">Welcome, {user.username}</span>
                    <button className="btn1 btn-logout1" onClick={logout}>Logout</button>
                </>
            ) : (
                <>
                    <a href="/login" className="btn1 btn-login1">Login</a>
                    <a href="/register" className="btn1 btn-register1">Register</a>
                </>
            )}
        </div>
    </div>        

    <header className="header-container">
        <nav className="main-nav">
            <div className="nav-left">
                {showBackButton && (
                    <button className="nav-button" onClick={goBack}>
                        ← Back
                    </button>
                )}
                {showBackButton && (
                    <button className="nav-button" onClick={goForward}>
                        Forward →
                    </button>
                )}
            </div>

            <ul className="nav-links">
                <li><a href="/">Home</a></li>
                <li><a href="/about">About us</a></li>
                <li><a href="/events">Events</a></li>
                <li><a href="/donations">Donations</a></li>
                <li><a href="/board-members">Board Members</a></li>
                <li><a href="/careers">Careers</a></li>
                <li><a href="/contact">Contact</a></li>
            </ul>
        </nav>

        <div className="sub-bar">
            <ul className="sub-menu">
                <li className="dropdown">
                    <a href="/aarogyakendra">Dr S. B. Kulkarni Arogya Kendra ▾</a>
                    <ul className="dropdown-content">
                        <li><a href="/departments">Departments and Services</a></li>
                        <li><a href="/appointment">Make an Appointment</a></li>
                        <li><a href="/findadoctor">Find a Doctor</a></li>
                        <li><a href="/healthEducation">Health Education</a></li>
                    </ul>
                </li>
                <li className="dropdown">
                    <a href="/niwara">Nivara Jyeshtha Sevashram</a>
                </li>
            </ul>
        </div>
    </header>
    </>
    );
};

export default Header;
