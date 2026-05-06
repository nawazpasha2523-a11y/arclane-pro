import React from 'react';
import './HomeJourney.css';

const HomeJourney = () => {
  const steps = [
    { num: '01', title: 'Say Hello', desc: 'A quick consultation to understand you, your lifestyle, and your home.' },
    { num: '02', title: 'Dream Together', desc: 'Meet your designer to shape the direction of your celebrity curated space.' },
    { num: '03', title: 'See It Come Alive', desc: 'Layouts, materials, and 3D designs bring your home into focus.' },
    { num: '04', title: 'Move In With A Smile', desc: 'A smooth 90-day build turns the design into reality.' },
    { num: '05', title: 'Trust The Process', desc: 'Your dedicated project manager keeps everything simple and clear.' }
  ];

  return (
    <section className="home-journey">
      <div className="container">
        <h2 className="section-title-center">How Your Home Comes Together</h2>
        <p className="subhead-center">
          A guided design experience built on clarity, collaboration and ease - shaped by<br />
          celebrity-curated design thinking and Bonito Designs' full-home expertise
        </p>
        <div className="journey-steps">
          {steps.map((step, index) => (
            <div className="step" key={index}>
              <div className="step-num">{step.num}</div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeJourney;