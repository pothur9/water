'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => scrollToSection('home')}>
          <div className="logo-icon">
            <Image
              src="/logo.jpeg"
              alt="Water for Life Logo"
              width={50}
              height={50}
              className="logo-image"
              priority
            />
          </div>
          <span className="logo-text">Water for Life</span>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-menu desktop-menu">
          <button onClick={() => scrollToSection('home')} className="nav-link">
            Home
          </button>
          <button onClick={() => scrollToSection('mission')} className="nav-link">
            Our Mission
          </button>
          <button onClick={() => scrollToSection('impact')} className="nav-link">
            Impact
          </button>
          <button onClick={() => scrollToSection('service-area')} className="nav-link">
            Service Area
          </button>
          <button onClick={() => scrollToSection('help')} className="nav-link nav-link-cta">
            Get Help
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <button onClick={() => scrollToSection('home')} className="mobile-nav-link">
            Home
          </button>
          <button onClick={() => scrollToSection('mission')} className="mobile-nav-link">
            Our Mission
          </button>
          <button onClick={() => scrollToSection('impact')} className="mobile-nav-link">
            Impact
          </button>
          <button onClick={() => scrollToSection('service-area')} className="mobile-nav-link">
            Service Area
          </button>
          <button onClick={() => scrollToSection('help')} className="mobile-nav-link mobile-nav-link-cta">
            Get Help
          </button>
        </div>
      )}

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.08);
          z-index: 1000;
          transition: all 0.3s ease;
        }

        .navbar-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 1rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
        }

        .logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-image {
          border-radius: 50%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .logo-image:hover {
          transform: scale(1.05);
        }

        .logo-text {
          font-size: 1.25rem;
          font-weight: 700;
          background: linear-gradient(135deg, #10b981 0%, #22c55e 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .navbar-menu {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .desktop-menu {
          display: none;
        }

        @media (min-width: 768px) {
          .desktop-menu {
            display: flex;
          }
        }

        .nav-link {
          background: none;
          border: none;
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0.5rem 0;
          position: relative;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--gradient-primary);
          transition: width 0.3s ease;
        }

        .nav-link:hover {
          color: var(--primary);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .nav-link-cta {
          background: var(--gradient-primary);
          color: white;
          padding: 0.625rem 1.5rem;
          border-radius: 9999px;
          font-weight: 600;
          box-shadow: 0 4px 14px rgba(16, 185, 129, 0.3);
        }

        .nav-link-cta::after {
          display: none;
        }

        .nav-link-cta:hover {
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
        }

        .mobile-menu-button {
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: var(--foreground);
          cursor: pointer;
          padding: 0.5rem;
        }

        @media (min-width: 768px) {
          .mobile-menu-button {
            display: none;
          }
        }

        .mobile-menu {
          display: flex;
          flex-direction: column;
          background: white;
          border-top: 1px solid var(--border);
          padding: 1rem;
          gap: 0.5rem;
        }

        @media (min-width: 768px) {
          .mobile-menu {
            display: none;
          }
        }

        .mobile-nav-link {
          background: none;
          border: none;
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.75rem 1rem;
          text-align: left;
          border-radius: 0.5rem;
          transition: all 0.3s ease;
        }

        .mobile-nav-link:hover {
          background: var(--background-secondary);
          color: var(--primary);
        }

        .mobile-nav-link-cta {
          background: var(--gradient-primary);
          color: white;
          font-weight: 600;
          margin-top: 0.5rem;
        }

        .mobile-nav-link-cta:hover {
          background: var(--gradient-primary);
          color: white;
          transform: translateY(-2px);
        }
      `}</style>
    </nav>
  );
}
