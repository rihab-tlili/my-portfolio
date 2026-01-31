import React from 'react';
import config from '../config';
import '../styles/Footer.css' ;

const Footer = () => {
  const currentYear = config.copyrightYear || new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container-custom">
        <div className="footer-content">
          <div className="footer-info">
            <h3>{config.name}</h3>
            <p>{config.fullTitle}</p>
            <p className="footer-tagline">{config.tagline}</p>
          </div>
          
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
          
          <div className="footer-contact">
            <p>{config.email}</p>
            <p>{config.location}</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} {config.name}. All rights reserved.</p>
          <p className="built-with">Built with {config.builtWith}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;