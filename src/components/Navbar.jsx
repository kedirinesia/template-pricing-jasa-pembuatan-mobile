import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaMobileAlt } from "react-icons/fa";
import "../styles/Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled glass" : ""}`}>
      <div className="container navbar-container">
        <a href="#" className="logo">
          <div className="logo-icon-bg">
            <FaMobileAlt />
          </div>
          <span>
            App<span className="text-gradient">Master</span>
          </span>
        </a>

        <div className={`nav-links ${isOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setIsOpen(false)}>
            Home
          </a>
          <a href="#services" onClick={() => setIsOpen(false)}>
            Services
          </a>
          <a href="#portfolio" onClick={() => setIsOpen(false)}>
            Portfolio
          </a>
          <a href="#pricing" onClick={() => setIsOpen(false)}>
            Pricing
          </a>
          <a
            href="#contact"
            className="btn btn-primary mobile-cta"
            onClick={() => setIsOpen(false)}
          >
            Start Project
          </a>
        </div>

        <div className="nav-actions">
          <a href="#contact" className="btn btn-primary desktop-cta">
            Start Project
          </a>
          <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
