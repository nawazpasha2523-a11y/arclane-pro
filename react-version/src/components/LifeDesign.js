import React from 'react';
import './LifeDesign.css';

const LifeDesign = () => {
  const features = [
    { icon: 'fas fa-sun', title: 'Daily Rhythms', description: 'Spaces designed to tune in to your day, from morning light to evening calm.' },
    { icon: 'fas fa-paw', title: 'Pet-Friendly Living', description: 'Scratch-resistant surfaces and durable fabrics designed to withstand everyday paws and play.' },
    { icon: 'fas fa-user-shield', title: 'Senior-Safe Comfort', description: 'Clear layouts and safe surfaces designed for the ease, confidence, and comfort of seniors.' },
    { icon: 'fas fa-home', title: 'Built Around You', description: 'Layouts designed around how your family gathers, moves, and spends time together.' },
    { icon: 'fas fa-heart', title: 'Family-First Design', description: 'Proportions and details that adapt to your comfort, habits, and routines.' }
  ];

  return (
    <section className="lifedesign">
      <div className="container">
        <h2 className="section-title-center">Our LifeDesign philosophy begins with how you live.</h2>
        <p className="subhead-center">
          Your routines, relationships, pauses, and patterns. We design homes that respond intuitively to everyday life,<br />
          shaping spaces that feel natural, and live beautiful.
        </p>
        <div className="lifedesign-grid">
          {features.map((feature, index) => (
            <div className="life-card" key={index}>
              <i className={`${feature.icon} life-icon`}></i>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LifeDesign;