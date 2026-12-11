import React from 'react';
import { MessageCircle, ExternalLink, ArrowUp } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/portfolioData';
import './ContactFooter.css';

const ContactFooter = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="contact-footer">
      <div className="container">
        <div className="cta-banner reveal">
          <div className="cta-content">
            <span className="cta-badge">Let&apos;s Build Something Great</span>
            <h2>Ready to Start Your Website or Web Application?</h2>
            <p>
              Click the button below to jump straight into a direct WhatsApp chat with
              me — fast response, clear discussion, and zero middlemen.
            </p>
          </div>

          <div className="cta-buttons">
            <a
              href={CONTACT_CONFIG.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold cta-wa-btn"
            >
              <MessageCircle size={20} />
              <span>Start Direct WhatsApp Chat</span>
            </a>

            <div className="social-links-row">
              <a
                href={CONTACT_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <span>Facebook Profile</span>
                <ExternalLink size={15} />
              </a>

              <a
                href={CONTACT_CONFIG.quoraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <span>Quora Profile</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Izhar Shams. All rights reserved.</p>
          <button type="button" className="back-top-btn" onClick={scrollToTop}>
            <span>Back to Top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>

      <a
        href={CONTACT_CONFIG.whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa-fab"
        aria-label="Chat on WhatsApp"
        title="Chat Directly on WhatsApp"
      >
        <MessageCircle size={25} />
      </a>
    </footer>
  );
};

export default ContactFooter;
