import React from 'react';
import './Collaborations.css';

const Collaborations = () => {
  const partners = [
    'Kohler', 'Hafele', 'Jaquar', 'Saint-Gobain', 'Asian Paints', 'Siemens'
  ];

  return (
    <section className="collaborations">
      <div className="container">
        <h2 className="section-title-center">Designing Branded Homes, Together</h2>
        <p className="subhead-center">
          Collaborations that enable seamless, well-integrated interior design delivery.
        </p>
        <div className="collab-logos">
          {partners.map((partner, index) => (
            <div className="collab-logo" key={index}>
              <img src={`assets/images/collab-${partner.toLowerCase()}.png`} alt={partner} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collaborations;