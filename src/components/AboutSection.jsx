import React from 'react';
import { CheckCircle2, Globe2, ShieldAlert, Cpu } from 'lucide-react';
import { PROFILE_ASSETS } from '../data/portfolioData';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section id="about" className="section about-section reveal">
      <div className="container about-grid">
        <div className="about-photo-wrap">
          <div className="about-photo-card">
            <img
              src={PROFILE_ASSETS.aboutPhoto}
              alt="Izhar Shams Portrait"
              className="about-img"
            />
          </div>
        </div>

        <div className="about-details">
          <span className="section-badge">About Me</span>
          <h2 className="section-title">
            Clean Design, <span>Full-Stack Logic</span> &amp; Security Awareness
          </h2>
          <p className="about-text">
            I&apos;m <strong>Izhar Shams</strong>, a dedicated web developer who builds modern,
            eye-catching websites and full-stack applications that clients can understand and
            use effortlessly within seconds.
          </p>
          <p className="about-text">
            Alongside full-stack development, I bring foundational{' '}
            <strong>Ethical Hacking &amp; Cyber Security</strong> practices to protect user
            data, plus lightweight <strong>AI integrations</strong> that add smart, modern
            capabilities to everyday business platforms.
          </p>

          <div className="about-pillars">
            <div className="pillar-item">
              <Globe2 size={20} />
              <div>
                <strong>Client-First Clarity</strong>
                <span>Clear structure so visitors grasp your value in under 1 minute.</span>
              </div>
            </div>

            <div className="pillar-item">
              <ShieldAlert size={20} />
              <div>
                <strong>Security-Conscious Builds</strong>
                <span>Safe input handling, clean auth flows, and hardened frontend logic.</span>
              </div>
            </div>

            <div className="pillar-item">
              <Cpu size={20} />
              <div>
                <strong>AI-Ready Workflows</strong>
                <span>Smart assistants, prompt-driven tools, and automated user helpers.</span>
              </div>
            </div>
          </div>

          <div className="about-checklist">
            <span>
              <CheckCircle2 size={16} /> Fast Loading &amp; Clean Code
            </span>
            <span>
              <CheckCircle2 size={16} /> Direct WhatsApp Communication
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
