----- js/main.js -----
// Main initialization file - orchestrates all modules
document.addEventListener('DOMContentLoaded', function() {
  console.log('Bonito Designs website initialized');
  
  // Initialize all core functionality
  // Note: Individual modules are self-initializing via IIFE,
  // but we ensure everything is loaded and track performance
  
  // Performance monitoring
  if ('performance' in window && 'mark' in performance) {
    performance.mark('app-init-start');
  }
  
  // Add custom cursor effect for luxury feel (optional premium touch)
  const initCustomCursor = () => {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      border: 2px solid var(--color-gold);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transition: transform 0.1s ease, width 0.2s, height 0.2s;
      transform: translate(-50%, -50%);
      opacity: 0;
    `;
    
    document.body.appendChild(cursor);
    
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      cursor.style.opacity = '1';
    });
    
    // Enlarge on hover over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn-primary, .stat-card, .life-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '40px';
        cursor.style.height = '40px';
        cursor.style.backgroundColor = 'rgba(200, 169, 126, 0.1)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.backgroundColor = 'transparent';
      });
    });
  };
  
  // Enable custom cursor only on desktop (not on touch devices)
  if (window.innerWidth > 1024 && !('ontouchstart' in window)) {
    // initCustomCursor(); // Uncomment to enable premium cursor effect
  }
  
  // Add intersection observer for lazy loading background images
  const lazyBackgrounds = document.querySelectorAll('[data-bg]');
  const bgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const bgUrl = element.dataset.bg;
        if (bgUrl) {
          element.style.backgroundImage = `url(${bgUrl})`;
          element.classList.add('bg-loaded');
        }
        bgObserver.unobserve(element);
      }
    });
  });
  
  lazyBackgrounds.forEach(bg => bgObserver.observe(bg));
  
  // Add smooth page transitions for internal navigation
  const handleInternalLinks = () => {
    const links = document.querySelectorAll('a[href^="/"]:not([target="_blank"]), a[href^="./"]');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href !== '#' && !href.startsWith('http')) {
          e.preventDefault();
          document.body.style.opacity = '0';
          setTimeout(() => {
            window.location.href = href;
          }, 300);
        }
      });
    });
  };
  
  // Restore body opacity on page load
  document.body.style.opacity = '1';
  document.body.style.transition = 'opacity 0.3s ease';
  
  handleInternalLinks();
  
  // Preload critical images
  const preloadImages = [
    'assets/images/hero-bg.jpg',
    'assets/images/atlas-coastal.jpg',
    'assets/images/before-shaswat.jpg'
  ];
  
  preloadImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });
  
  // Console branding
  console.log('%c Bonito Designs | Celebrity Curated Homes ', 'background: #000; color: #c8a97e; font-size: 14px; padding: 4px 8px; border-radius: 4px;');
  
  if ('performance' in window && 'mark' in performance) {
    performance.mark('app-init-end');
    performance.measure('app-init', 'app-init-start', 'app-init-end');
    console.log(`App initialized in ${performance.getEntriesByName('app-init')[0]?.duration.toFixed(2)}ms`);
  }
});