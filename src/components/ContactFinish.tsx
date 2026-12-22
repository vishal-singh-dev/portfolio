import React from 'react';
import { profileData } from '../data/profile';
import { Mail, Linkedin, FileText } from 'lucide-react';
import { getSectionNumber } from '../config/sections';

export const ContactFinish: React.FC = () => {
  return (
    <section
      id="contact"
      style={{
        paddingTop: 'var(--spacing-12)',
        paddingBottom: 'var(--spacing-12)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="section-label">
        {getSectionNumber('contact')} / Contact & Finish Line
      </div>

      <h2
        style={{
          fontSize: 'clamp(2rem, 3.8vw, 3rem)',
          fontWeight: 600,
          color: 'var(--text-primary)',
          letterSpacing: '-0.03em',
          lineHeight: 1.2,
          maxWidth: '740px',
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
          maxWidth: '680px',
          marginBottom: 'var(--spacing-6)',
        }}
      >
        I'm interested in engineering challenges that require thoughtful systems design, reliable implementation,
        robust data integrity, and pragmatic problem-solving. Whether you are scaling an enterprise architecture
        or solving a tough production bottleneck, let's connect.
      </p>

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
        <a
          href={`mailto:${profileData.email}`}
          className="btn-primary"
        >
          <Mail size={16} />
          <span>Email Vishal</span>
        </a>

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
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
            Email
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
            {profileData.email}
          </span>
        </div>

        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
            Direct Contact
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
            {profileData.phone}
          </span>
        </div>

        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
            Location
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
            {profileData.location}
          </span>
        </div>
      </div>
    </section>
  );
};
