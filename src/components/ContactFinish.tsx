import React, { useState } from 'react';
import { profileData } from '../data/profile';
import { Mail, Linkedin, FileText } from 'lucide-react';
import { getSectionNumber } from '../config/sections';
import { getEmail, openEmail } from '../utils/contact';

const metaLabelStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: '0.72rem',
  color: 'var(--text-muted)',
  display: 'block',
  textTransform: 'uppercase',
};

const metaValueStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: '0.88rem',
  color: 'var(--text-primary)',
};

export const ContactFinish: React.FC = () => {
  // The address is only decoded after the visitor clicks, so it is never in the page source.
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null);

  return (
    <section
      id="contact"
      style={{
        paddingTop: 'var(--spacing-12)',
        paddingBottom: 'var(--spacing-12)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {/* Heading + paragraph on the left, character video on the right (unused space) */}
      <div className="contact-top">
        <div>
          <div className="section-label">
            {getSectionNumber('contact')} / Contact
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3rem)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              lineHeight: 1.2,
              marginBottom: 'var(--spacing-4)',
            }}
          >
            Good software is built one decision at a time.
          </h2>

          <p
            style={{
              fontSize: '1.15rem',
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              margin: 0,
            }}
          >
            I'm interested in engineering challenges that require thoughtful systems design, reliable implementation,
            robust data integrity, and pragmatic problem-solving. Whether you are scaling an enterprise architecture
            or solving a tough production bottleneck, let's connect.
          </p>
        </div>

        <div className="contact-top-media">
          <video
            className="contact-video"
            src="/business-card.webm"
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Action buttons */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '14px',
          marginBottom: 'var(--spacing-10)',
        }}
      >
        <button type="button" onClick={openEmail} className="btn-primary">
          <Mail size={16} />
          <span>Email Vishal</span>
        </button>

        <a
          href={profileData.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <Linkedin size={16} />
          <span>Connect on LinkedIn</span>
        </a>

        <a
          href={profileData.resumeUrl}
          download="Vishal_Singh_Resume.pdf"
          className="btn-secondary"
        >
          <FileText size={16} />
          <span>Download Resume</span>
        </a>
      </div>

      {/* Direct Contact Metadata Table */}
      <div
        style={{
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
          padding: '16px 0',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: 'var(--spacing-10)',
        }}
      >
        <div>
          <span style={metaLabelStyle}>Email</span>
          {revealedEmail ? (
            <span style={metaValueStyle}>{revealedEmail}</span>
          ) : (
            <button
              type="button"
              onClick={() => setRevealedEmail(getEmail())}
              style={{
                ...metaValueStyle,
                background: 'transparent',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              Click to reveal
            </button>
          )}
        </div>

        <div>
          <span style={metaLabelStyle}>Location</span>
          <span style={metaValueStyle}>{profileData.location}</span>
        </div>
      </div>
    </section>
  );
};
