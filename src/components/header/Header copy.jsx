import "./Header.css";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const Header = () => {
    const { user, logout } = useAuth();

    return (
        <div className="header-wrapper">
            {/* ===== TOP BAR ===== */}
            <div className="topbar">
                <div className="topbar-left">
                    <div className="top-item">
                        📞 +91-233-2123456
                    </div>
                    <div className="top-item">
                        ✉ info@janasevaarogyakendra.com
                    </div>
                </div>

                <div className="topbar-right">
                    <div className="top-item emergency">
                        🕒 24/7 Emergency
                    </div>
                    <div className="language-switcher">
                        🇺🇸 English | 🇮🇳 Marathi
                    </div>
                </div>
            </div>

            {/* ===== MAIN HEADER ===== */}
            <div className="main-header">
                <div className="logo-section">
                    <img src="/jsvm-logo.png" alt="Logo" />
                </div>

                <div className="title-section">
                    <h1>Janseva Vishwast Mandal, Madhavnagar</h1>
                    <p>
                        न त्वं कामये राज्यं न स्वर्गं न अपुनर्भवम्।
                        कामये दुःखतप्तानां प्राणिनामार्तिनाशनम्॥
                    </p>
                </div>

                <div className="auth-section">
                    {user ? (
                        <>
              <span className="welcome-text">
                Welcome, {user.username}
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

            {/* ===== NAVIGATION ===== */}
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
    );
};

export default Header;