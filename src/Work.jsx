import React from 'react';
import './Work.css';

/* ── Inline SVG icons ── */
const IconLayers = ({ accent }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 2L14 5.5L8 9L2 5.5L8 2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M2 9L8 12.5L14 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconGrid = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.3"/>
    <rect x="9" y="2" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.3"/>
    <rect x="2" y="9" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.3"/>
    <rect x="9" y="9" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.3"/>
  </svg>
);

const IconMic = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="5" y="1.5" width="6" height="8.5" rx="3" stroke="currentColor" strokeWidth="1.35"/>
    <path d="M3 8.5C3 11.261 5.239 13.5 8 13.5s5-2.239 5-5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round"/>
    <line x1="8" y1="13.5" x2="8" y2="15" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round"/>
  </svg>
);

const IconZap = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
    <path d="M7.5 1.5L3 7.5H6.5L5.5 11.5L10 5.5H6.5L7.5 1.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
  </svg>
);

/* ── Speed track sub-component ── */
function SpeedTrack({ wpm, maxWpm = 200, active }) {
  const pct = Math.min((wpm / maxWpm) * 100, 100);
  return (
    <div className="work__track" role="progressbar" aria-valuenow={wpm} aria-valuemax={maxWpm}>
      <div
        className="work__track-fill"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

/* ── Card sub-component ── */
function CompareCard({ active, icons, eyebrow, title, body, wpm, maxWpm }) {
  return (
    <div className={`work__card${active ? ' work__card--active' : ''}`}>
      {/* Left: text */}
      <div className="work__left">
        <div className="work__icons">
          {icons.map((ic, i) => (
            <div key={i} className={`work__icon-box${active && i === 0 ? ' work__icon-box--accent' : ''}`}>
              {ic}
            </div>
          ))}
        </div>
        {eyebrow && <p className="work__card-eyebrow">{eyebrow}</p>}
        <h3 className="work__card-title">{title}</h3>
        <p className="work__card-body">{body}</p>
      </div>

      {/* Right: speed viz */}
      <div className="work__right">
        <div className="work__scale">
          <span className="work__scale-label">0WPM</span>
          <span className="work__scale-label">45 WPM</span>
          <span className="work__scale-label">200 WPM</span>
        </div>

        <SpeedTrack wpm={wpm} maxWpm={maxWpm} active={active} />

        <div className="work__speed-badge">
          <span className="work__speed-icon">
            <IconZap />
          </span>
          <span className="work__speed-label">Speed</span>
          <span className="work__speed-value">{wpm}mps</span>
        </div>
      </div>
    </div>
  );
}

/* ── Main export ── */
export default function Work() {
  return (
    <section className="work" aria-labelledby="work-heading">

      <div className="work__grid">
        {/* Card 1 — The Bottleneck (inactive / dim) */}
        <CompareCard
          active={false}
          icons={[<IconLayers />, <IconGrid />]}
          eyebrow="The Bottleneck"
          title="The Bottleneck"
          body="Most people speak 3–4× faster than they type. Your keyboard is physically limiting how fast you can capture your ideas."
          wpm={45}
          maxWpm={200}
        />

        {/* Card 2 — The Unfair Advantage (active / blue) */}
        <CompareCard
          active={true}
          icons={[<IconMic />]}
          title="The Unfair Advantage"
          body="Whispr captures 150+ words per minute with perfect accuracy, freeing you to focus on the quality of your content, not the mechanics of typing."
          wpm={500}
          maxWpm={500}
        />
      </div>

      {/* Heading */}
      <div className="work__heading">
        <h2 id="work-heading">
          <em>Get Started</em> In Seconds
        </h2>
        <p>
          A simple three-step flow that turns your voice into
          perfectly formatted text across any application.
        </p>
      </div>

    </section>
  );
}