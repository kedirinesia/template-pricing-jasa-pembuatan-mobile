import { FaMobileAlt, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <div className="logo">
            <FaMobileAlt style={{ color: 'var(--color-primary)' }} />
            <span>App<span className="text-gradient">Master</span></span>
          </div>
          <p>
            Your trusted partner in digital transformation. 
            Creating world-class mobile experiences.
          </p>
        </div>
        
        <div className="footer-links">
          <h4>Company</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#careers">Careers</a>
        </div>

        <div className="footer-links">
          <h4>Services</h4>
          <a href="#ios">iOS Dev</a>
          <a href="#android">Android Dev</a>
          <a href="#design">UI/UX Design</a>
        </div>

        <div className="footer-social">
          <h4>Connect</h4>
          <div className="social-icons">
             <a href="#"><FaInstagram /></a>
             <a href="#"><FaLinkedin /></a>
             <a href="#"><FaGithub /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 AppMaster Studio. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
