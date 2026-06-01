import "./Header.css";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const Header = () => {
    const { user, logout } = useAuth();

    return (
        <header className="header-wrapper">
            {/* ===== TOP BAR ===== */}
            <div className="topbar">
                <div className="topbar-left">
                    <div className="top-item">📞 +91-233-2123456</div>
                    <div className="top-item">✉ info@janasevaarogyakendra.com</div>
                </div>

                <div className="topbar-right">
                    <div className="top-item emergency">🕒 24/7 Emergency</div>
                    <div className="top-item language-switcher">🇺🇸 English | 🇮🇳 Marathi</div>
                </div>
            </div>

            {/* ===== MAIN HEADER ===== */}
            <div className="main-header">
                <div className="header-content">
                    {/* Logo */}
                    <div className="logo">
                        <img src="/jsvm-logo.png" alt="JSVM Logo" />
                    </div>

                    {/* Title & Sanskrit Text */}
                    <div className="title-section">
                        <h1>Janseva Vishwast Mandal, Madhavnagar</h1>
                        <p className="sanskrit-text">
                            न त्वं कामये राज्यं न स्वर्गं न अपुनर्भवम्।<br />
                            कामये दुःखतप्तानां प्राणिनामार्तिनाशनम्॥
                        </p>
                    </div>

                    {/* Auth Section */}
                    <div className="auth-section">
                        {user ? (
                            <>
                                {/* <span className="welcome-text">Welcome, {user.username}</span> */}
                                <span className="welcome-text">
                                    Welcome, {user?.email || user?.username}
                                </span>
                                <button className="btn primary" onClick={logout}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn primary">
                                    Login
                                </Link>
                                <Link to="/register" className="btn outline">
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>

                {/* ===== NAVBAR ===== */}
                <nav className="navbar">
                    <ul className="nav-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/events">Events</Link></li>
                        <li><Link to="/donations">Donations</Link></li>
                        <li><Link to="/board-members">Board Members</Link></li>
                        <li><Link to="/careers">Careers</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;