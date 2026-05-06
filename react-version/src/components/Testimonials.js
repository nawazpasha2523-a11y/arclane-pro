import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Bonito Designs created a home that truly feels like us, thoughtful, personal and beautifully detailed. From the kitchen to my mother's room, every space reflects our story. Seamless process, loved every bit of it.",
      author: "Mehreen Pirzada"
    },
    {
      quote: "Bonito Designs understood our expectations, our requirements and brought our thoughts into reality!",
      author: "Shashwant Koul"
    },
    {
      quote: "Bonito Designs transformed our home with thoughtful, personalised design and a smooth, collaborative process. The result reflects our style perfectly and we'd happily recommend them.",
      author: "Raghavan VS"
    },
    {
      quote: "The process was really collaborative with out of the box thinking. I appreciate the work done in every corner of the house.",
      author: "Madhumita & Deeraj"
    },
    {
      quote: "Bonito Designs delivered a timeless, premium home with flawless detail and a smooth, on-time experience. It exceeded our expectations.",
      author: "Chandrashekhar Joshi"
    },
    {
      quote: "Bonito Designs gave us a spacious, elegant home that feels truly ours. Thoughtful design, smooth execution, and constant support made the entire journey effortless. 10/10 experience.",
      author: "Varun Pandey"
    }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title-center">Stories from Inside Bonito Homes</h2>
        <p className="subhead-center">
          Real homeowners. Real journeys. And the little design decisions that changed everything.
        </p>
        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <div className="testimonial" key={index}>
              <i className="fas fa-quote-left"></i>
              <p>{item.quote}</p>
              <strong>— {item.author}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;