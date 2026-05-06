----- js/form.js -----
// Consultation Form Handling
(function() {
  const form = document.getElementById('consultForm');
  const formMessage = document.getElementById('formMessage');
  
  function validateForm(formData) {
    const name = formData.get('fullName')?.trim();
    const phone = formData.get('phone')?.trim();
    const email = formData.get('email')?.trim();
    const city = formData.get('city');
    
    if (!name || name.length < 2) {
      return 'Please enter a valid name (minimum 2 characters)';
    }
    
    if (!phone || !/^[0-9]{10}$/.test(phone)) {
      return 'Please enter a valid 10-digit phone number';
    }
    
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Please enter a valid email address';
    }
    
    if (!city || city === 'Select City') {
      return 'Please select your city';
    }
    
    return null;
  }
  
  async function submitForm(formData) {
    // Simulate API call with mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Thank you! A Bonito expert will call you within 24 hours.'
        });
      }, 1500);
    });
  }
  
  function showMessage(message, isError = false) {
    if (formMessage) {
      formMessage.textContent = message;
      formMessage.style.color = isError ? '#dc3545' : '#28a745';
      formMessage.style.fontWeight = '500';
      
      // Clear message after 5 seconds
      setTimeout(() => {
        if (formMessage) {
          formMessage.textContent = '';
        }
      }, 5000);
    }
  }
  
  function setFormLoading(isLoading) {
    const submitBtn = form?.querySelector('button[type="submit"]');
    if (submitBtn) {
      if (isLoading) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
        submitBtn.style.opacity = '0.7';
      } else {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Request Callback';
        submitBtn.style.opacity = '1';
      }
    }
  }
  
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(form);
      const error = validateForm(formData);
      
      if (error) {
        showMessage(error, true);
        return;
      }
      
      setFormLoading(true);
      showMessage('Sending your request...', false);
      
      try {
        const result = await submitForm(formData);
        
        if (result.success) {
          showMessage(result.message, false);
          form.reset();
          
          // Optional: track conversion (Google Analytics, etc.)
          if (typeof gtag !== 'undefined') {
            gtag('event', 'consultation_request', {
              'event_category': 'form',
              'event_label': 'Homepage Consultation'
            });
          }
        } else {
          showMessage('Something went wrong. Please try again.', true);
        }
      } catch (error) {
        console.error('Form submission error:', error);
        showMessage('Network error. Please check your connection.', true);
      } finally {
        setFormLoading(false);
      }
    });
  }
  
  // Real-time phone number formatting
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 10) value = value.slice(0, 10);
      e.target.value = value;
    });
  }
  
  // Track form abandonment (optional analytics)
  let formInteraction = false;
  if (form) {
    form.addEventListener('focusin', () => {
      if (!formInteraction) {
        formInteraction = true;
        console.log('Form interaction started');
        // Could send analytics event here
      }
    });
  }
})();