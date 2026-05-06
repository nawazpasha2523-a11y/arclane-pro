import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : '';
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <div className="logo">
            <h1 className="logo-text">BONITO</h1>
            <span className="logo-sub">DESIGNS</span>
          </div>
          
          <nav className="main-nav desktop-nav">
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#studio">Studio</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#experience">Experience Centre</a></li>
              <li><a href="#refer">Refer & Earn</a></li>
            </ul>
          </nav>
          
          <div className="header-actions">
            <a href="#" className="btn-outline">Sign In</a>
            <a href="#consultation" className="btn-primary">Book Consultation</a>
            <div className="mobile-menu-toggle" onClick={toggleMobileMenu}>
              <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </div>
          </div>
        </div>
      </header>
      
      <div className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
        <ul>
          <li><a href="#home" onClick={closeMobileMenu}>Home</a></li>
          <li><a href="#studio" onClick={closeMobileMenu}>Studio</a></li>
          <li><a href="#portfolio" onClick={closeMobileMenu}>Portfolio</a></li>
          <li><a href="#experience" onClick={closeMobileMenu}>Experience Centre</a></li>
          <li><a href="#refer" onClick={closeMobileMenu}>Refer & Earn</a></li>
          <li><a href="#" onClick={closeMobileMenu} className="mobile-signin">Sign In</a></li>
          <li><a href="#consultation" onClick={closeMobileMenu} className="mobile-book">Book Consultation</a></li>
        </ul>
      </div>
    </>
  );
};

export default Header;