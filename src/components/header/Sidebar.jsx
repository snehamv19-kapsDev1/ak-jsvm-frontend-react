import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h3>Services</h3>
      <ul>
        <li>
          <Link to="/aarogyakendra">Dr S. B. Kulkarni Aarogya Kendra</Link>
        </li>
        <li>
          <Link to="/niwara">Nivara Jyeshtha Sevashram</Link>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
