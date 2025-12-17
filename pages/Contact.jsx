import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>We would love to work with you! Send us your queries or project details.</p>
      </section>

      <div className="contact-wrapper">
        {/* Contact Form */}
        <form className="contact-form">
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <input type="text" name="business" placeholder="Your Business / Brand" />
          <textarea name="message" placeholder="Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>

        {/* Contact Details */}
        <div className="contact-info">
          <h3>Reach Us At</h3>

          {/* Email - Simple mailto link (opens blank email) */}
          <div className="contact-item">
            <span className="contact-label">Email:</span>
            <a
              href="mailto:varender444@gmail.com"
              className="contact-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              varender444@gmail.com
            </a>
          </div>

          {/* Phone Numbers */}
          <div className="contact-item">
            <span className="contact-label">Phone:</span>
            <div className="phone-links">
              <a href="tel:+918606193665" className="contact-link">
                +91 8606193665
              </a>
              <a href="tel:+919633424025" className="contact-link">
                +91 9633424025
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="contact-item">
            <span className="contact-label">Location:</span>
            <p className="location-text">Alappuzha, Kerala, India</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;