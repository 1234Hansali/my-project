import React from 'react';
import './Footer.css';

/**
 * Footer component for the application
 */
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {new Date().getFullYear()} Book Library. All rights reserved.</p>
        <p>Made with ❤️ for book lovers</p>
      </div>
    </footer>
  );
};

export default Footer;
