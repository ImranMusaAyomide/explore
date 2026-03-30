import React from 'react';
import './Feature.css';

/* ── Icon components (inline SVG, no deps) ── */
const IconKeyboard = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="1" y="4" width="14" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M4 7h1M7 7h1M10 7h1M4 10h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);

const IconDoc = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 2h5.5L12 4.5V14H4V2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M9.5 2v2.5H12" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M6 7h4M6 9.5h4M6 12h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);

const IconBudget = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M5 6h6M5 9h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="11.5" cy="9.5" r="1.2" stroke="currentColor" strokeWidth="1.1"/>
  </svg>
);

const IconProject = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.3"/>
    <rect x="8.5" y="2" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.3"/>
    <rect x="2" y="8.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.3"/>
    <rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.3"/>
  </svg>
);

const IconMeeting = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M2.5 13c0-2.485 2.462-4.5 5.5-4.5s5.5 2.015 5.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);

const IconFeedback = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2 3h12v8H9l-3 2v-2H2V3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
  </svg>
);

const IconDesign = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
  </svg>
);

const MicIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <rect x="4.5" y="1" width="5" height="8" rx="2.5" stroke="#1a6cff" strokeWidth="1.4"/>
    <path d="M2 7c0 2.761 2.239 5 5 5s5-2.239 5-5" stroke="#1a6cff" strokeWidth="1.4" strokeLinecap="round"/>
    <line x1="7" y1="12" x2="7" y2="13.5" stroke="#1a6cff" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

/* ── Row data ── */
const ROWS = [
  { icon: <IconKeyboard />, label: 'Manual Typing' },
  { icon: <IconBudget />,   label: 'Budget Review' },
  { icon: <IconProject />,  label: 'Project Update' },
  { icon: <IconMeeting />,  label: 'Meeting Notes' },
  { icon: <IconFeedback />, label: 'Client Feedback' },
  { icon: <IconDesign />,   label: 'Design Review' },
];

/* ── Component ── */
export default function Feature() {
  return (
    <section className="feature" aria-labelledby="feature-heading">

      {/* ── Comparison card ── */}
      <div className="feature__card" role="img" aria-label="Before and after comparison of manual typing vs voice dictation">

        {/* Header */}
        <div className="feature__card-header">
          <div className="feature__col-label">
            <IconKeyboard />
            Manual Typing
          </div>
          <div className="feature__col-label feature__col-label--right">
            <span className="mic-wrap">
              <MicIcon />
            </span>
            Whispr&nbsp;Note
            <span className="badge">1 left</span>
          </div>
        </div>

        {/* Row grid */}
        <div className="feature__rows">
          {/* Left column — manual */}
          <div className="feature__cell">
            {ROWS.map((row, i) => (
              <div className="feature__row" key={`left-${i}`}>
                <span className="feature__icon">{row.icon}</span>
                <span className="feature__row-label">{row.label}</span>
              </div>
            ))}
          </div>

          {/* Right column — voice (all done) */}
          <div className="feature__cell feature__cell--right">
            {ROWS.map((row, i) => (
              <div
                className={`feature__row${i === 0 ? ' feature__row--active' : ''}`}
                key={`right-${i}`}
              >
                <span className="feature__icon">{row.icon}</span>
                <span className="feature__row-label">{row.label}</span>
                {i > 0 && (
                  <span className="feature__done" aria-label="Done">
                    Done
                    <span className="feature__done-dot" aria-hidden="true" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Heading ── */}
      <div className="feature__heading">
        <h2 id="feature-heading">
          <strong>Problem:</strong> Typing Is Slow
        </h2>
        <p>
          A simple three-step flow that turns your voice into perfectly
          formatted text across any application.
        </p>
      </div>

    </section>
  );
}