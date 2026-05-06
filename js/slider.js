----- js/slider.js -----
// Initialize Swiper Sliders
document.addEventListener('DOMContentLoaded', function() {
  // Design Atlas Slider
  const atlasSwiper = new Swiper('.atlas-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
    on: {
      init: function() {
        console.log('Atlas slider initialized');
      },
    },
  });
  
  // Transformations Slider
  const transformSwiper = new Swiper('.transform-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 40,
      },
    },
  });
  
  // Optional: Add lazy loading for images
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });
  
  lazyImages.forEach(img => imageObserver.observe(img));
  
  // Pause autoplay on hover for better UX
  const sliders = [atlasSwiper, transformSwiper];
  sliders.forEach(slider => {
    const container = slider.el;
    if (container) {
      container.addEventListener('mouseenter', () => {
        slider.autoplay.stop();
      });
      container.addEventListener('mouseleave', () => {
        slider.autoplay.start();
      });
    }
  });
});