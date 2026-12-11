import React from 'react';
import { Code2, ShieldCheck, BrainCircuit } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import './SkillsSection.css';

const iconMap = {
  fullstack: Code2,
  security: ShieldCheck,
  ai: BrainCircuit,
};

const SkillsSection = () => {
  return (
    <section id="skills" className="section skills-section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Core Expertise</span>
          <h2 className="section-title">
            Full-Stack Engineering, <span>Ethical Hacking</span> &amp; AI Skills
          </h2>
          <p className="section-subtitle">
            A balanced skill set combining modern web development, defensive cyber
            security awareness, and practical artificial intelligence tools.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const IconComponent = iconMap[category.id] || Code2;
            return (
              <article key={category.id} className="skill-card">
                <div className="skill-card-top">
                  <div className="skill-icon-box">
                    <IconComponent size={24} />
                  </div>
                  <h3>{category.title}</h3>
                  <p>{category.subtitle}</p>
                </div>

                <div className="skill-pills">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
