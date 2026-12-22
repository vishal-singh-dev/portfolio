import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Capabilities } from './components/Capabilities';
import { Approach } from './components/Approach';
import { AppliedAi } from './components/AppliedAi';
import { Projects } from './components/Projects';
import { ContactFinish } from './components/ContactFinish';
import { profileData } from './data/profile';
import { sectionsConfig, isSectionVisible } from './config/sections';
import { ArrowUp } from 'lucide-react';

// Only sections enabled in src/config/sections.ts are tracked while scrolling
const SECTION_IDS = [
  'intro',
  'experience',
  'capabilities',
  'approach',
  'applied-ai',
  'projects',
  'contact',
].filter(isSectionVisible);

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('intro');

  // Monitor scroll progress accurately and without hijacking
  useEffect(() => {
    const handleScroll = () => {
      // Determine active section based on vertical viewport positioning
      const viewportMid = window.innerHeight * 0.38;
      let currentSection = SECTION_IDS[0] ?? '';

      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportMid) {
            currentSection = SECTION_IDS[i];
            break;
          }
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Header / Navigation */}
      <Navigation activeSection={activeSection} />

      {/* Main Two-Column Editorial Layout */}
      <main style={{ flex: 1 }}>
        <div className="main-layout">
          {/* Main Reading Area (Priority 1 & 2: Content & Typography) */}
          <div className="content-column">
            {sectionsConfig.intro && <Hero />}
            {sectionsConfig.experience && <Experience />}
            {sectionsConfig.capabilities && <Capabilities />}
            {sectionsConfig.approach && <Approach />}
            {sectionsConfig['applied-ai'] && <AppliedAi />}
            {sectionsConfig.projects && <Projects />}
            {sectionsConfig.contact && <ContactFinish />}
          </div>
        </div>
      </main>

      {/* Understated Editorial Footer */}
      <footer
        style={{
          borderTop: '1px solid var(--border)',
          backgroundColor: '#0a0a0a',
          padding: '48px 24px',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--page-max-width)',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                color: 'var(--text-primary)',
                fontWeight: 600,
                marginBottom: '4px',
              }}
            >
              {profileData.name} — {profileData.role}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
              }}
            >
              Designed as an engineering publication & continuous road journey.
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
              }}
            >
              {profileData.location} · {profileData.email}
            </span>

            <button
              onClick={scrollToTop}
              className="btn-secondary"
              style={{
                padding: '6px 12px',
                fontSize: '0.74rem',
                fontFamily: 'var(--font-mono)',
                gap: '6px',
              }}
              title="Return to top"
            >
              <ArrowUp size={12} />
              <span>TOP</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
