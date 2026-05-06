import React from 'react';
import './Stats.css';

const Stats = () => {
  const stats = [
    { number: '14000+', label: 'Homes\nDesigned for real life, curated with celebrity vision.' },
    { number: '10 Million +', label: 'Sq Ft thoughtfully designed spaces.' },
    { number: '14+ Years', label: 'Of full-home design experience.' },
    { number: '150+', label: 'An in-house team that understands how homes work.' },
    { number: '90-Day Delivery', label: 'Streamlined execution. Clear timelines. No guesswork.' },
    { number: '10+ Year Warranty', label: 'Built to last, backed with long-term peace of mind.' }
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <h2 className="section-title-center">Why Homeowners Choose Bonito</h2>
        <p className="subhead-center">
          Born in Bengaluru. Trusted across India. India's largest full-home-only interior design brand,<br />
          creating branded homes shaped by celebrity-curated design thinking, deep expertise, and a thoughtful understanding of how people live.
        </p>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
        <div className="stats-cta">
          <a href="#" className="btn-outline-dark">Explore The Difference</a>
        </div>
      </div>
    </section>
  );
};

export default Stats;