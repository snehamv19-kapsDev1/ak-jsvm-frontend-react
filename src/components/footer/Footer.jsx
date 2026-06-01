import React from 'react';
import './Footer.css'; // Import the CSS for the Footer
import logo from '/jsvm-logo.png'; // Assuming image_bfe88a.png is your logo and in the same folder

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-contact-info">
          <img src={logo} alt="Janseva Vishwast Mandal Logo" className="footer-logo" />
          <p className="footer-mandal-name">Janseva Vishwast Mandal, Madhavnagar</p>

          <div className="footer-address">
            <p>Guruvar Peth, Madhavnagar,</p>
            <p>Sangli, Maharashtra</p>
            <p>Phone: (0233) – 2310753</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;