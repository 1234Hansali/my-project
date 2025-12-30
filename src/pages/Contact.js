import React, { useState } from 'react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useForm from '../hooks/useForm';
import './Contact.css';

/**
 * Contact Page component with controlled form and validation
 */
const Contact = () => {
  useDocumentTitle('Contact');
  const [submitted, setSubmitted] = useState(false);

  // Initial form values
  const initialValues = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  /**
   * Validation function for the form
   * @param {Object} values - Form values to validate
   * @returns {Object} - Errors object
   */
  const validate = (values) => {
    const errors = {};

    // Name validation
    if (!values.name.trim()) {
      errors.name = 'Name is required';
    } else if (values.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    if (!values.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
      errors.email = 'Invalid email address';
    }

    // Subject validation
    if (!values.subject.trim()) {
      errors.subject = 'Subject is required';
    }

    // Message validation
    if (!values.message.trim()) {
      errors.message = 'Message is required';
    } else if (values.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }

    return errors;
  };

  /**
   * Handle form submission
   */
  const onSubmit = async (values) => {
    // Simulate API call with delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Form submitted:', values);
    setSubmitted(true);
    
    // Reset after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
      resetForm();
    }, 5000);
  };

  // Use the custom form hook
  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm
  } = useForm(initialValues, validate);

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>Have questions? We'd love to hear from you.</p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <div className="info-card">
            <div className="info-icon">📍</div>
            <h3>Visit Us</h3>
            <p>123 Library Street<br />Booktown, BK 12345</p>
          </div>
          <div className="info-card">
            <div className="info-icon">📞</div>
            <h3>Call Us</h3>
            <p>(555) 123-4567<br />Mon-Fri: 9AM-6PM</p>
          </div>
          <div className="info-card">
            <div className="info-icon">✉️</div>
            <h3>Email Us</h3>
            <p>info@booklibrary.com<br />support@booklibrary.com</p>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send us a Message</h2>
          
          {submitted ? (
            <div className="success-message">
              <div className="success-icon">✓</div>
              <h3>Thank you for your message!</h3>
              <p>We'll get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="contact-form" noValidate>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={touched.name && errors.name ? 'error' : ''}
                  placeholder="Your full name"
                />
                {touched.name && errors.name && (
                  <span className="error-message">{errors.name}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={touched.email && errors.email ? 'error' : ''}
                  placeholder="your.email@example.com"
                />
                {touched.email && errors.email && (
                  <span className="error-message">{errors.email}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  value={values.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={touched.subject && errors.subject ? 'error' : ''}
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="membership">Membership</option>
                  <option value="book-request">Book Request</option>
                  <option value="feedback">Feedback</option>
                  <option value="technical">Technical Support</option>
                </select>
                {touched.subject && errors.subject && (
                  <span className="error-message">{errors.subject}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={touched.message && errors.message ? 'error' : ''}
                  placeholder="Tell us what's on your mind..."
                ></textarea>
                {touched.message && errors.message && (
                  <span className="error-message">{errors.message}</span>
                )}
              </div>

              <button 
                type="submit" 
                className="submit-btn" 
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
