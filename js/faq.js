----- js/faq.js -----
// FAQ Accordion Functionality
(function() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  function initFaq() {
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other items (optional: for single open at a time)
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
          }
        });
        
        // Toggle current item
        if (!isActive) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    });
  }
  
  // Open first FAQ by default? (optional)
  function openFirstFaq() {
    if (faqItems.length > 0 && !faqItems[0].classList.contains('active')) {
      // Optional: keep all closed initially for better UX
      // faqItems[0].classList.add('active');
    }
  }
  
  initFaq();
  openFirstFaq();
  
  // Search/filter functionality (bonus)
  const faqSearch = () => {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search questions...';
    searchInput.className = 'faq-search';
    searchInput.style.cssText = `
      width: 100%;
      max-width: 500px;
      margin: 0 auto var(--spacing-xl);
      padding: 12px 20px;
      border: 1px solid var(--color-gray-300);
      border-radius: 30px;
      display: block;
      font-size: var(--text-sm);
    `;
    
    const faqContainer = document.querySelector('.faq-list');
    const faqSection = document.querySelector('.faq');
    const titleElement = faqSection?.querySelector('.section-title-center');
    
    if (faqContainer && titleElement) {
      titleElement.insertAdjacentElement('afterend', searchInput);
      
      searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const items = document.querySelectorAll('.faq-item');
        
        items.forEach(item => {
          const questionText = item.querySelector('.faq-question').textContent.toLowerCase();
          const answerText = item.querySelector('.faq-answer').textContent.toLowerCase();
          
          if (questionText.includes(searchTerm) || answerText.includes(searchTerm)) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    }
  };
  
  // Uncomment to enable search functionality
  // faqSearch();
})();