import React from 'react';
import SectionHeader from './shell/SectionHeader';

export default function Music() {
  return (
    <div>
      <SectionHeader label="now playing">music</SectionHeader>
      <p style={{ fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '1rem' }}>
        I play guitar and sing, take drum lessons, and write songs with friends. I'm in a few bands
        and play around New York City.
      </p>
      <div style={{ border: '1px solid var(--fg-faint)', borderRadius: 8, padding: '1.5rem' }}>
        <p style={{ color: 'var(--fg-dim)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
          bad diplomat · 2025
        </p>
        <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', marginBottom: '0.75rem' }}>
          Headcannon
        </h2>
        <p style={{ lineHeight: 1.7, marginBottom: '1.5rem' }}>
          I played guitar, synth, and backing vocals on this record. Give it a listen.
        </p>
        <a
          href="https://baddiplomat.bandcamp.com/album/headcannon"
          target="_blank"
          rel="noopener noreferrer"
        >
          listen on Bandcamp ↗
        </a>
      </div>
      <div style={{ border: '1px solid var(--fg-faint)', borderRadius: 8, padding: '1.5rem', marginTop: '1rem' }}>
        <p style={{ color: 'var(--fg-dim)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
          demos and works in progress
        </p>
        <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', marginBottom: '0.75rem' }}>
          On Samply
        </h2>
        <p style={{ lineHeight: 1.7, marginBottom: '0.75rem' }}>
          Browse the full collection on Samply to hear tracks in the folders, too.
        </p>
        <a
          href="https://samply.app/p/46ed9603-305d-44a9-849d-d8f0a8f31a54?si=sUxJEaYbIBMM1tIPK5MFHPm2g2r2"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'inline-block', marginBottom: '1rem' }}
        >
          browse all tracks and folders on Samply ↗
        </a>
        <iframe
          src="https://samply.app/embed/46ed9603-305d-44a9-849d-d8f0a8f31a54?si=sUxJEaYbIBMM1tIPK5MFHPm2g2r2"
          title="Eric Feinstein's music on Samply"
          allow="autoplay"
          loading="lazy"
          style={{ width: '100%', height: 340, border: 0, borderRadius: 4, display: 'block' }}
        />
      </div>
    </div>
  );
}
