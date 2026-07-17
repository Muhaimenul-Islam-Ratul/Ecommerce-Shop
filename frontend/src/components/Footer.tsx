import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Footer.css';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      // Mock newsletter signup
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <div className="newsletter-container container">
          <div className="newsletter-text">
            <h3>Subscribe to Our Newsletter</h3>
            <p>Get 10% off your first purchase and stay updated with our latest jersey drops & seasonal discounts.</p>
          </div>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-button">
              {subscribed ? 'Subscribed!' : <Send size={18} />}
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="footer-content container">
        <div className="footer-grid">
          {/* Brand Info Column */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <span>VELOCITY</span>FIT
            </Link>
            <p className="brand-description">
              Unleash the athlete in you. We provide premium premium jerseys, polos, and activewear crafted for maximum style and comfort.
            </p>
            {/* Social Icons - Side-by-Side (as requested in prior conversations) */}
            <div className="footer-social-icons">
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              {/* TikTok */}
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="social-icon-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-tiktok"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              </a>
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-icon-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="footer-col">
            <h4>Shop Collections</h4>
            <ul>
              <li><Link to="/shop?category=Jersey">Official Jerseys</Link></li>
              <li><Link to="/shop?category=Polo">Premium Polos</Link></li>
              <li><Link to="/shop?category=Pants">Chinos & Trousers</Link></li>
              <li><Link to="/shop?category=Kids">Kids Collection</Link></li>
              <li><Link to="/shop?category=Accessories">Accessories</Link></li>
            </ul>
          </div>

          {/* Customer Support Column */}
          <div className="footer-col">
            <h4>Customer Support</h4>
            <ul>
              <li><Link to="/contact">Contact Support</Link></li>
              <li><Link to="/faq">FAQs</Link></li>
              <li><Link to="/shipping">Shipping & Returns</Link></li>
              <li><Link to="/size-guide">Size Guide</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="footer-col">
            <h4>Get in Touch</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>Sector 11, Uttara, Dhaka, Bangladesh</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>+880 1712-345678</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <span>info@velocityfit.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <div className="bottom-container container">
          <p>&copy; {new Date().getFullYear()} VELOCITYFIT. All rights reserved.</p>
          <div className="payment-icons">
            {/* Mock payment icons */}
            <span className="payment-tag">SSLCommerz</span>
            <span className="payment-tag">bKash</span>
            <span className="payment-tag">Nagad</span>
            <span className="payment-tag">Visa / Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
