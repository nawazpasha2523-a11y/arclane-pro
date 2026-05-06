import React from 'react';
import './ExperienceCTA.css';

const ExperienceCTA = () => {
  const scrollToConsultation = () => {
    const consultationSection = document.getElementById('consultation');
    if (consultationSection) {
      consultationSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="experience-cta">
      <div className="container experience-bg">
        <h2>Step Into The Bonito Experience</h2>
        <p>
          Our experience centres aren't just showrooms; they're living expressions of how we design.
          Walk through full-home setups, feel the materials, see the detailing up close, and understand
          how thoughtful design comes together before it ever reaches your home.
        </p>
        <button className="btn-primary" onClick={scrollToConsultation}>Choose slot</button>
      </div>
    </section>
  );
};

export default ExperienceCTA;