----- js/navbar.js -----
// Mobile Navigation Toggle
(function() {
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const body = document.body;
  
  let isMobileNavOpen = false;
  
  function toggleMobileNav() {
    isMobileNavOpen = !isMobileNavOpen;
    mobileNav.classList.toggle('active', isMobileNavOpen);
    body.style.overflow = isMobileNavOpen ? 'hidden' : '';
    
    // Change icon
    const icon = mobileToggle.querySelector('i');
    if (isMobileNavOpen) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  }
  
  function closeMobileNav() {
    if (isMobileNavOpen) {
      toggleMobileNav();
    }
  }
  
  if (mobileToggle) {
    mobileToggle.addEventListener('click', toggleMobileNav);
  }
  
  // Close mobile nav when clicking a link
  const mobileLinks = document.querySelectorAll('.mobile-nav a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });
  
  // Close mobile nav on window resize (if becoming desktop)
  let resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      if (window.innerWidth > 1024 && isMobileNavOpen) {
        closeMobileNav();
      }
    }, 250);
  });
  
  // Header scroll effect
  const header = document.querySelector('.site-header');
  let lastScroll = 0;
  
  function updateHeaderScroll() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  }
  
  window.addEventListener('scroll', updateHeaderScroll);
  updateHeaderScroll(); // Initial check
})();