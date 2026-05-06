----- js/scroll.js -----
// Scroll animations and effects
(function() {
  // Reveal elements on scroll
  const revealElements = document.querySelectorAll('.reveal');
  
  function checkReveal() {
    const windowHeight = window.innerHeight;
    const revealThreshold = 150;
    
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      
      if (elementTop < windowHeight - revealThreshold) {
        element.classList.add('active');
      }
    });
  }
  
  // Add reveal class to elements that should animate
  const sectionsToAnimate = document.querySelectorAll(
    '.stats-section, .lifedesign, .design-atlas, .home-journey, .transformations, .testimonials, .collaborations, .faq'
  );
  
  sectionsToAnimate.forEach(section => {
    section.classList.add('reveal');
  });
  
  // Also add to children of stats-grid for staggered effect
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card, index) => {
    card.classList.add('reveal');
    card.style.transitionDelay = `${index * 0.1}s`;
  });
  
  const lifeCards = document.querySelectorAll('.life-card');
  lifeCards.forEach((card, index) => {
    card.classList.add('reveal');
    card.style.transitionDelay = `${index * 0.1}s`;
  });
  
  const steps = document.querySelectorAll('.step');
  steps.forEach((step, index) => {
    step.classList.add('reveal');
    step.style.transitionDelay = `${index * 0.1}s`;
  });
  
  const testimonials = document.querySelectorAll('.testimonial');
  testimonials.forEach((testimonial, index) => {
    testimonial.classList.add('reveal');
    testimonial.style.transitionDelay = `${index * 0.1}s`;
  });
  
  // Smooth scroll for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Back to top button (create if needed)
  const createBackToTop = () => {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'back-to-top';
    button.style.cssText = `
      position: fixed;
      bottom: 80px;
      right: 24px;
      width: 45px;
      height: 45px;
      background: var(--color-gold);
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transition: all var(--transition-normal);
      z-index: 998;
      border: none;
      box-shadow: var(--shadow-md);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 500) {
        button.style.opacity = '1';
        button.style.visibility = 'visible';
      } else {
        button.style.opacity = '0';
        button.style.visibility = 'hidden';
      }
    });
    
    button.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  };
  
  // Initialize scroll reveal check
  window.addEventListener('scroll', checkReveal);
  window.addEventListener('load', () => {
    checkReveal();
    createBackToTop();
  });
  
  checkReveal(); // Initial check
})();