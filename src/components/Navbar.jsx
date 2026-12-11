import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/portfolioData';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Feedback', href: '#feedback' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="brand-logo" onClick={() => setMenuOpen(false)}>
          <span className="brand-monogram">IS</span>
          <div className="brand-text">
            <strong>Izhar Shams</strong>
            <span>Dev • Security • AI</span>
          </div>
        </a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            href={CONTACT_CONFIG.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold nav-wa-btn"
            onClick={() => setMenuOpen(false)}
          >
            <MessageCircle size={17} />
            <span>WhatsApp Me</span>
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle Menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
