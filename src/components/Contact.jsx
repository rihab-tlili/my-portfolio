import React, { useState } from 'react';
import { motion } from 'framer-motion';
const MotionButton = motion.button;

import { 
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaPaperPlane, 
  FaUser, 
  FaBriefcase, 
  FaCheckCircle,
  FaLinkedin,
  FaGithub,
  FaGlobe
} from 'react-icons/fa';
import config from '../config';
import '../styles/Contact.css';

const Contact = () => {
  // Use values from config
  const { linkedinUrl, githubUrl, email, location, timezone } = config;
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    setFormStatus('sending');
    
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setFormStatus('');
      }, 3000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="contact">
      <div className="container-custom">
        <div className="contact-header">
          <h2 className="contact-title">Get In Touch</h2>
          <p className="contact-subtitle">
            Interested in opportunities or collaboration? Reach out anytime
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column - Contact Info */}
          <div className="contact-info-section">
            <div className="contact-methods">
              {/* Contact Method Cards */}
              <div className="method-card">
                <div className="method-icon location">
                  <FaMapMarkerAlt />
                </div>
                <div className="method-content">
                  <h3>Location</h3>
                  <p className="method-main">{location}</p>
                  <p className="method-detail">Available for remote work worldwide</p>
                </div>
              </div>

              <div className="method-card">
                <div className="method-icon email">
                  <FaEnvelope />
                </div>
                <div className="method-content">
                  <h3>Email</h3>
                  <p className="method-main">{email}</p>
                  <p className="method-detail">Response within 24 hours</p>
                </div>
              </div>

              <div className="method-card">
                <div className="method-icon timezone">
                  <FaGlobe />
                </div>
                <div className="method-content">
                  <h3>Timezone</h3>
                  <p className="method-main">{timezone}</p>
                  <p className="method-detail">Flexible working hours</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="social-section">
              <h3>Connect Online</h3>
              <div className="social-links">
                <a 
                  href={linkedinUrl}
                  target="_blank" 
                  rel="noopener noreferrer nofollow"
                  className="social-link linkedin"
                >
                  <FaLinkedin />
                  <span>LinkedIn</span>
                </a>
                <a 
                  href={githubUrl}
                  target="_blank" 
                  rel="noopener noreferrer nofollow"
                  className="social-link github"
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Availability */}
            <div className="availability-section">
              <div className="availability-header">
                <div className="status-indicator">
                  <div className="status-dot"></div>
                  <span>{config.availability.status}</span>
                </div>
              </div>
              <div className="availability-tags">
                {config.availability.tags.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="contact-form-section">
            <div className="form-card">
              <div className="form-header">
                <h3>Send a Message</h3>
                <p>Have a project in mind? Let's discuss it</p>
              </div>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">
                      <FaUser className="label-icon" />
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">
                      <FaEnvelope className="label-icon" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">
                    <FaBriefcase className="label-icon" />
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Project inquiry or opportunity"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project, opportunity, or any questions you might have..."
                  />
                </div>

                <MotionButton
                  type="submit"
                  className={`submit-btn ${formStatus}`}
                  whileHover={{ scale: formStatus ? 1 : 1.02 }}
                  whileTap={{ scale: formStatus ? 1 : 0.98 }}
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending' ? (
                    <>
                      <div className="spinner"></div>
                      Sending...
                    </>
                  ) : formStatus === 'success' ? (
                    <>
                      <FaCheckCircle className="btn-icon" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      Send Message
                      <FaPaperPlane className="btn-icon" />
                    </>
                  )}
                </MotionButton>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;