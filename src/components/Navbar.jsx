import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Context } from "../main";
import axios from "axios";
import { toast } from "react-toastify";
import { AiOutlineClose } from "react-icons/ai";
import { GiHamburgerMenu } from "react-icons/gi";
import SideNavBar from "./header/SideNav";

const Navbar1 = () => {
  const [show, setShow] = useState(true);
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);
  const navigateTo = useNavigate();

  const handleLogout = async () => {
    await axios
      .get("http://localhost:4000/api/v1/user/patient/logout", {
        withCredentials: true,
      })
      .then((res) => {
        toast.success(res.data.message);
        setIsAuthenticated(false);
        
      })
      .catch((err) => {
        toast.error(err.response.data.message);
      });
  };

  const gotoLogin = async () => {
    navigateTo("/login");
    setShow(!show)
  };
    return (
      <header className="main-header">
        <div className="top-bar">
          <div className="logo-title">
            <img src="/jsvm-logo.png" alt="Janseva Logo" className="logo" />
            <div>
              <h1 className="org-name">Janseva Vishwasst Mandal, Madhavnagar</h1>
              <p className="sanskrit-line">
                न तर्हि कामये राज्यं न स्वर्गं नापुनर्भवम्।<br />
                कामये दुःखताप्तानां प्राणिनामार्तिनाशनम्॥
              </p>
            </div>
          </div>

          <div className="language-switch">
            <span>
              <img src="/usa.png" alt="English" className="flag" /> English
            </span>
            <span>
              <img src="/india.png" alt="Marathi" className="flag" /> Marathi
            </span>
          </div>
        </div>
        <SideNavBar/>
        <nav className="nav-bar">

          <SideNavBar/>
 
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
      </header>
    );
  };
  
  export default Navbar;
