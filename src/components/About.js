import React, { useEffect, useState } from 'react';
import GlitchText from './shell/GlitchText';
import SectionHeader from './shell/SectionHeader';
import TradingCard from './about/TradingCard';
import { useIsMobile } from '../hooks/useIsMobile';

const ROLES = [
  'front-end engineer',
  'musician',
  'react native dev',
  'guitarist',
  'songwriter',
  'vibe-coder',
  'producer',
  'new yorker',
];

export default function About() {
  const [roleIdx, setRoleIdx] = useState(0);
  const isMobile = useIsMobile();

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="about-grid">
      <div className="about-text">
        <SectionHeader label="whoami">eric feinstein</SectionHeader>

        <div style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)', marginBottom: '0.5rem', color: 'var(--fg-dim)' }}>
          i am a{' '}
          <GlitchText duration={500} trigger={roleIdx} className="rainbow-text">
            {ROLES[roleIdx]}
          </GlitchText>
        </div>

        <div style={{ color: 'var(--fg-dim)', fontSize: '0.85rem', marginBottom: '2rem' }}>
          BA, Computer Science · CWRU&nbsp;'18
          <br />
          Fullstack Academy&nbsp;'19
        </div>

        <p style={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
          I'm a senior frontend engineer with over 7 years of experience in React, TypeScript,
          frontend architecture, and API integration. I work across technical design, platform
          delivery, and mentorship, partnering with designers and product teams to build useful,
          reliable experiences.
        </p>
        <p style={{ marginTop: '1.5rem' }}>
          <a href="mailto:erichfeinstein@gmail.com">email me ↗</a>
          {' · '}
          <a href="https://github.com/erichfeinstein" target="_blank" rel="noopener noreferrer">
            see my work on GitHub ↗
          </a>
          {' · '}
          <a href="https://www.linkedin.com/in/eric-feinstein" target="_blank" rel="noopener noreferrer">
            connect on LinkedIn ↗
          </a>
        </p>
      </div>

      {/* Offset so the card's top aligns with 'eric feinstein', not '// whoami' */}
      <div className="about-card">
        {isMobile ? (
          <div style={{ width: 220, border: '1px solid var(--fg-faint)', lineHeight: 0 }}>
            <img
              src="/me.jpg"
              alt="eric feinstein"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        ) : (
          <TradingCard src="/me.jpg" alt="eric feinstein" />
        )}
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 2rem;
          align-items: start;
        }
        .about-card { margin-top: 1.75rem; }

        @media (max-width: 700px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
          .about-card {
            order: -1;
            margin-top: 0;
            justify-self: center;
          }
        }
      `}</style>
    </div>
  );
}
