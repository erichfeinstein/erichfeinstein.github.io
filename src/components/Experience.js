import React from 'react';
import SectionHeader from './shell/SectionHeader';

const experiences = [
  {
    company: 'Grubhub',
    title: 'Senior Software Engineer',
    period: 'Dec 2021 - Present',
    details: [
      'Owned frontend launch work for The Drop, aligning animations and responsive layouts with Figma designs and defining UI behavior with backend engineers for partner disclosures and card-network redemption delays',
      'Built a Claude Code visual QA skill that uses Jira tickets and Git diffs to select affected screens and components, then generates before-and-after screenshots across iOS, Android, and web at relevant device sizes',
      'Led technical design and implementation of a Backend-for-Frontend and built a Protobuf-based web renderer for dynamically generated merchant and product pages',
      'Built a React content management platform for Grubhub+, reducing production incidents related to page performance and legal copy',
      'Consolidated restaurant offers and promotions across enterprise and small-business portals, reducing duplicated platform maintenance',
    ],
  },
  {
    company: 'Branding Brand',
    title: 'Development Manager',
    period: 'June 2020 - Dec 2021',
    details: [
      'Led an engineering team delivering React-based vaccination and PPE management tools and e-commerce experiences for a Fortune 500 pharmaceutical retailer',
      'Maintained and contributed to Flagship, an open-source e-commerce platform supporting web, iOS, and Android using React Native Web',
    ],
  },
  {
    company: 'Cedrus Digital',
    title: 'Software Engineer',
    period: 'April 2019 - May 2020',
    details: [
      'Built the foundation of an enterprise web application for a global car rental company, delivering account management features',
      'Created reusable, tested React components in partnership with designers',
    ],
  },
];

export default function Experience() {
  return (
    <div>
      <SectionHeader label="professionally">experience</SectionHeader>
      <div style={{ position: 'relative', paddingLeft: '1.5rem' }}>
        <div style={{ position: 'absolute', left: 6, top: 8, bottom: 8, width: 1, background: 'var(--fg-faint)' }} />
        {experiences.map((exp, i) => (
          <article key={i} style={{ position: 'relative', marginBottom: '2.5rem' }}>
            <span style={{
              position: 'absolute', left: -21, top: 10, width: 9, height: 9, borderRadius: '50%',
              background: 'var(--bg)', border: '1px solid var(--fg)',
            }} />
            <header>
              <h2 style={{ fontSize: '1.6rem' }}>{exp.company}</h2>
              <div style={{ color: 'var(--fg-dim)' }}>{exp.title}</div>
              <div style={{ color: 'var(--fg-dim)', fontSize: '0.85rem' }}>{exp.period}</div>
            </header>
            <ul style={{ listStyle: 'none', marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {exp.details.map((d, j) => (
                <li key={j} style={{ paddingLeft: '1rem', position: 'relative', lineHeight: 1.6 }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--fg-dim)' }}>&gt;</span>
                  {d}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
