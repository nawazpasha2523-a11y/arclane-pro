import React, { useState } from 'react';
import './ConsultationForm.css';

const ConsultationForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;
    
    if (name === 'phone') {
      processedValue = value.replace(/\D/g, '').slice(0, 10);
    }
    
    setFormData(prev => ({ ...prev, [name]: processedValue }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim() || formData.fullName.length < 2) {
      setMessage({ text: 'Please enter a valid name (minimum 2 characters)', type: 'error' });
      return false;
    }
    if (!formData.phone || formData.phone.length !== 10) {
      setMessage({ text: 'Please enter a valid 10-digit phone number', type: 'error' });
      return false;
    }
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setMessage({ text: 'Please enter a valid email address', type: 'error' });
      return false;
    }
    if (!formData.city || formData.city === '') {
      setMessage({ text: 'Please select your city', type: 'error' });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setTimeout(() => setMessage({ text: '', type: '' }), 5000);
      return;
    }
    
    setIsSubmitting(true);
    setMessage({ text: 'Sending your request...', type: 'info' });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setMessage({ text: 'Thank you! A Bonito expert will call you within 24 hours.', type: 'success' });
    setFormData({ fullName: '', phone: '', email: '', city: '' });
    setIsSubmitting(false);
    
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  return (
    <section className="consultation-form" id="consultation">
      <div className="container">
        <h2>Book a consultation call</h2>
        <p>Begin your home design journey with a dedicated Bonito expert</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <select name="city" value={formData.city} onChange={handleChange} required>
            <option value="">Select City</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Mumbai">Mumbai</option>
          </select>
          <button type="submit" className="btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Request Callback'}
          </button>
          {message.text && (
            <div className={`form-message ${message.type}`}>
              {message.text}
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default ConsultationForm;