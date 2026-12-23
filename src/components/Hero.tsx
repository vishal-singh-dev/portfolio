import React, { useEffect, useRef } from 'react';
import { profileData } from '../data/profile';
import { getSectionNumber } from '../config/sections';
import { openEmail } from '../utils/contact';
import { FileText, ArrowDown, Mail, Linkedin, MapPin, GraduationCap } from 'lucide-react';

// The clip is ~5s: framed head-to-thigh, slowly zooming in to head-to-waist.
// The text starts smaller and grows to its normal size in step with the video.
const TEXT_START_SCALE = 0.8;
const CLIP_SECONDS = 5;

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Drive the text zoom from the video's own playhead so it stays in sync
  // (including every loop), instead of running a separate CSS animation.
  useEffect(() => {
    const video = videoRef.current;
    const text = textRef.current;
    if (!video || !text) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      text.style.transform = 'none';
      return;
    }

    let raf = 0;
    const tick = () => {
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : CLIP_SECONDS;
      const progress = Math.min(Math.max(video.currentTime / dur, 0), 1);
      const scale = TEXT_START_SCALE + (1 - TEXT_START_SCALE) * progress;
      text.style.transform = `scale(${scale})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const topOffset = 70;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="intro"
      style={{
        paddingTop: 'calc(var(--spacing-16) + 20px)',
        paddingBottom: 'var(--spacing-12)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="section-label">
          {getSectionNumber('intro')} / {profileData.heroHeadline}
        </div>
      <div className="hero-top">
        <div ref={textRef} className="hero-text">
        

        {/* Fixed split: each row reads left -> character -> right, then the next row */}
        <h1
          style={{
            fontSize: 'clamp(1.9rem, 3.2vw, 2.8rem)',
            fontWeight: 600,
            lineHeight: 1.16,
            letterSpacing: '-0.03em',
            color: 'var(--text-primary)',
            marginTop: 'var(--spacing-2)',
            marginBottom: 'var(--spacing-4)',
          }}
        >
          <span className="split-row">
            <span className="split-left">I build software</span>{' '}
            <span className="split-right">systems that work</span>
          </span>
          <span className="split-row">
            <span className="split-left">beyond the</span>{' '}
            <span className="split-right">happy path.</span>
          </span>
        </h1>

        <p
          className="split-row"
          style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.12rem)',
            lineHeight: 1.7,
            color: 'var(--text-secondary)',
            margin: 0,
          }}
        >
          <span className="split-left">
            I design and build frontend experiences, backend services, and data-intensive applications.
          </span>{' '}
          <span className="split-right">
            My work spans system design, enterprise architecture, database engineering, and production troubleshooting.
          </span>
        </p>
        </div>

        {/* Character sits on top of the section, centered over the gap in the text */}
        <video
          ref={videoRef}
          className="hero-video"
          src="/coffee.webm"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
      </div>

      {/* Meta Specifications Table / Badges */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
          padding: '18px 0',
          marginBottom: 'var(--spacing-6)',
        }}
      >
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', marginBottom: '4px' }}>
            Current Focus
          </span>
          <span style={{ color: 'var(--text-primary)', fontSize: '0.92rem', fontWeight: 500 }}>
            Enterprise Fintech & Systems
          </span>
        </div>

        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', marginBottom: '4px' }}>
            Location
          </span>
          <span style={{ color: 'var(--text-primary)', fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={14} color="var(--text-muted)" />
            {profileData.location}
          </span>
        </div>

        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', marginBottom: '4px' }}>
            Education
          </span>
          <span style={{ color: 'var(--text-primary)', fontSize: '0.92rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <GraduationCap size={14} color="var(--text-muted)" />
            {profileData.education.degree}, {profileData.education.year}
          </span>
        </div>
      </div>

      {/* Primary & Secondary Actions */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <button
          onClick={() => scrollTo('experience')}
          className="btn-primary"
        >
          <span>Explore my experience</span>
          <ArrowDown size={15} />
        </button>

        <a
          href={profileData.resumeUrl}
          download="Vishal_Singh_Resume.pdf"
          className="btn-secondary"
        >
          <FileText size={15} />
          <span>Download resume</span>
        </a>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginLeft: 'auto',
          }}
          className="hero-social-links"
        >
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="subtle-tag"
            style={{ padding: '8px 12px', gap: '6px' }}
          >
            <Linkedin size={13} />
            <span>LinkedIn</span>
          </a>

          <button
            type="button"
            onClick={openEmail}
            className="subtle-tag"
            style={{ padding: '8px 12px', gap: '6px', cursor: 'pointer' }}
          >
            <Mail size={13} />
            <span>Email</span>
          </button>
        </div>
      </div>
    </section>
  );
};
