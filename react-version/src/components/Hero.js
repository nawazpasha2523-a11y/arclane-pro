import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <div className="hero-badge">GAURIKHAN</div>
        <h1 className="hero-title">Experience India's<br>Leading Design Voice</h1>
        <p className="hero-desc">
          At Bonito Designs, design doesn't start with layouts, it starts with you.<br />
          Your life, your habits, your future, thoughtfully translated into a home shaped<br />
          by celebrity design sensibility, crafted to live beautifully every day.
        </p>
        <div className="global-advisor-tag">
          Global Design Advisor<br />for Bonito Designs
        </div>
        <div className="hero-note">
          Gauri Khan's globally inspired design sensibility guides our creative direction,<br />
          shaping thoughtful, refined homes for today. This vision comes alive through Design Atlas,<br />
          a curated collection of world-inspired themes for modern Indian homes.
        </div>
        <a href="#explore" className="btn-primary btn-hero">Explore The Difference</a>
      </div>
    </section>
  );
};

export default Hero;