import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Handle newsletter subscription logic here
    console.log("Subscribing email:", email);
    setEmail("");
    alert("Thank you for subscribing to our newsletter!");
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Section */}
            <div className="footer-brand">
              <div className="brand-logo">
                <h3 className="brand-name">SaarthiX</h3>
                <p className="brand-tagline">Empowering Futures Together</p>
              </div>
              <p className="brand-description">
                Bridging the gap between students, institutes, and industry through innovative training programs, career guidance, and collaborative partnerships for a brighter future.
              </p>
              <div className="social-links">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link">
                  <span>LinkedIn</span>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-link">
                  <span>Twitter</span>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-link">
                  <span>Facebook</span>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link">
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-links">
              <h5 className="footer-title">Quick Links</h5>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About Us</a></li>
                <li><a href="/services">Our Services</a></li>
                <li><a href="/partnerships">Partnerships</a></li>
                <li><a href="/success-stories">Success Stories</a></li>
                <li><a href="/blog">Blog</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            {/* Our Services */}
            <div className="footer-services">
              <h5 className="footer-title">Our Services</h5>
              <ul>
                <li><a href="#students">Students</a></li>
                <li><a href="#institute">Institute</a></li>
                <li><a href="#industry">Industry</a></li>
                <li><a href="/pricing">Pricing</a></li>
                <li><a href="/resources">Resources</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-contact">
              <h5 className="footer-title">Get In Touch</h5>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <div>
                    <p>1705, 19th Main Road, Sector 2,</p>
                    <p>HSR Layout, Bengaluru, 560102, India</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <a href="tel:+917795500937">+91 779 550 0937</a>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <a href="mailto:support@nattlabs.com">support@nattlabs.com</a>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🕒</span>
                  <div>
                    <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                    <p>Sat: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="footer-newsletter">
              <h5 className="footer-title">Stay Updated</h5>
              <p className="newsletter-desc">
                Subscribe to our newsletter for the latest updates on opportunities and success stories.
              </p>
              <form onSubmit={handleSubscribe} className="newsletter-form">
                <div className="input-group">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="email-input"
                  />
                  <button type="submit" className="subscribe-btn">
                    Subscribe
                  </button>
                </div>
              </form>
              <div className="newsletter-benefits">
                <p>✓ Weekly job opportunities</p>
                <p>✓ Industry insights</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>© {new Date().getFullYear()} SaarthiX. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a href="/cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
