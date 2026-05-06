import React from 'react';
import './MediaCoverage.css';

const MediaCoverage = () => {
  const publications = [
    'Architectural Digest', 'Elle Decor', 'Homes India', 'Vogue Living', 'Economic Times', 'Forbes India'
  ];

  return (
    <section className="media-coverage">
      <div className="container">
        <h2 className="section-title-center">Design That Gets Noticed</h2>
        <p className="subhead-center">Our work and vision covered by India's leading media publications.</p>
        <div className="media-logos">
          {publications.map((pub, index) => (
            <div className="media-logo" key={index}>
              <img src={`assets/images/media-${pub.toLowerCase().replace(/ /g, '-')}.svg`} alt={pub} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MediaCoverage;