import React, { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What services does Bonito offer?",
      answer: "Bonito offers end-to-end interior design, from space planning and design development to material selection, custom furniture, lighting guidance, décor, and complete on-site execution. Our teams manage every detail so your home comes together as one cohesive, thoughtfully finished space."
    },
    {
      question: "Do you only do full-home interiors?",
      answer: "Full-home interiors are our core focus. In select cases, we also take on key spaces where the scope allows. In every project, we ensure the design feels complete and well considered."
    },
    {
      question: "What is the design process like?",
      answer: "Your dedicated designer guides you through every stage. From understanding how you live, to shaping concepts, presenting layouts and 3D visuals, selecting materials, and overseeing execution. The process is structured, clear, and designed to feel easy and reassuring."
    },
    {
      question: "How long does it take to complete a home?",
      answer: "Once designs are approved, most full-home projects move into a 90-day execution phase. Timelines may vary based on design complexity, material choices, and site conditions."
    },
    {
      question: "Do you design custom furniture?",
      answer: "Yes. We design custom-built solutions such as kitchens, wardrobes, and storage systems, along with curated loose furniture that complements your home's overall design language."
    },
    {
      question: "Which cities do you serve?",
      answer: "We currently offer full-home interior design services in Bengaluru and Mumbai, supported by dedicated design studios and in-house execution teams."
    },
    {
      question: "What are the payment options?",
      answer: "Our payment structure is phased across the design and execution journey to keep it convenient. We also offer attractive financing options, including zero-cost EMI plans through leading banks. Your design consultant will help you choose what works best for your project."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq">
      <div className="container">
        <h2 className="section-title-center">Your Home Design Questions, Answered</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className={`faq-item ${activeIndex === index ? 'active' : ''}`} key={index}>
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                {faq.question}
                <i className={`fas fa-chevron-${activeIndex === index ? 'up' : 'down'}`}></i>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;