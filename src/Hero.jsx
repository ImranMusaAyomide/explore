import React from 'react';
import './Hero.css';
import logo from './assets/blue-circle.svg'

const NAV_LINKS = ['About', 'Features', 'Customers', 'Careers'];

export default function Hero() {
  return (
    <section className="hero" aria-label="Hero section">

      {/* Atmospheric background orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      {/* ── Navbar ── */}
      <nav className="hero__nav" aria-label="Primary navigation">
        <div className="hero__logo">
          <img src={logo} alt="Logo" />
        </div>

        <ul className="hero__nav-links">
          {NAV_LINKS.map((label) => (
            <li key={label}>
              <a href={`#${label.toLowerCase()}`}>{label}</a>
            </li>
          ))}
        </ul>

        <a href="#download" className="hero__nav-cta">
          Download
        </a>
      </nav>

      {/* ── Trust badge ── */}
      <div className="hero__trust" role="note">
        <span className="hero__trust-dot" aria-hidden="true" />
        Trusted by 50k+ Users Worldwide
      </div>

      {/* ── Main content ── */}
      <div className="hero__content">
        <h1 className="hero__headline">
          Write 2x faster with<br />
          <em>AI‑powered</em> voice
        </h1>

        <p className="hero__sub">
          Dictate naturally, auto‑format your text, fix mistakes instantly, and
          write across apps without touching your keyboard.
        </p>

        <a href="#download" className="hero__btn">
          Download for Mac
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

    </section>
  );
}