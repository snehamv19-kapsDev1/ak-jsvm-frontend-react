import React from "react";
import './Footer.css'; // Import the CSS file for styling

const Footer = () => {
  return (
    <>
    <footer class="footer-container">
      <div class="footer-main">
        <img src="jsvm-logo.png" alt="Janseva Logo" class="footer-logo" />
        <div class="footer-text">
          <h2 class="org-name">Janseva Vishwasstt Mandal, Madhavnagar</h2>
          <p>Guruvar Peth, Madhavnagar,<br />Sangli, Maharashtra</p>
          <p>Phone: (0233) – 2310753</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 Developed by KAPS Technology Inc</p>
      </div>
    </footer>
    </>
  );
};

export default Footer;
