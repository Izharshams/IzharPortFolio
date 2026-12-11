import React from 'react';
import {
  MessageCircle,
  ArrowDownRight,
  Sparkles,
  Shield,
  Code2,
} from 'lucide-react';
import { CONTACT_CONFIG, PROFILE_ASSETS } from '../data/portfolioData';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-glow hero-glow-1" />
      <div className="hero-glow hero-glow-2" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-pill">
            <Sparkles size={15} />
            <span>Available for Freelance &amp; Web Projects</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gold-shimmer">Izhar Shams</span> — Building
            Fast, Secure &amp; Smart Web Experiences.
          </h1>

          <p className="hero-description">
            I craft high-converting frontend interfaces and full-stack web applications
            backed by an <strong>Ethical Hacking</strong> security mindset and practical{' '}
            <strong>AI integrations</strong>. Everything your business needs to stand out
            online — clear, responsive, and ready to scale.
          </p>

          <div className="hero-actions">
            <a
              href={CONTACT_CONFIG.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold hero-primary-btn"
            >
              <MessageCircle size={19} />
              <span>Chat Directly on WhatsApp</span>
            </a>

            <a href="#projects" className="btn-outline">
              <span>Explore Live Projects</span>
              <ArrowDownRight size={18} />
            </a>
          </div>

          <div className="hero-highlights">
            <div className="highlight-chip">
              <Code2 size={17} />
              <span>Full-Stack MERN &amp; UI</span>
            </div>
            <div className="highlight-chip">
              <Shield size={17} />
              <span>Ethical Security Mindset</span>
            </div>
            <div className="highlight-chip">
              <Sparkles size={17} />
              <span>AI-Powered Features</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-frame-outer">
            <div className="photo-frame-inner">
              <img
                src={PROFILE_ASSETS.heroPhoto}
                alt="Izhar Shams"
                className="hero-profile-img"
              />
            </div>

            <div className="floating-card floating-top">
              <span className="dot-live" />
              <div>
                <strong>100% Responsive</strong>
                <small>240px Micro to 4K Screens</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <Shield size={20} className="gold-icon" />
              <div>
                <strong>Clean &amp; Secure Code</strong>
                <small>Frontend + Full-Stack + AI</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
