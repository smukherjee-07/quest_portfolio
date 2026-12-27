import React, { useEffect, useState } from 'react';
import { portfolioContent } from './data/portfolioContent';
import { PixelIcon } from './components/PixelIcons';
import { Reveal } from './components/Reveal';
import { HeroForestBackdrop } from './components/HeroForestBackdrop';
import { QuestMapSection } from './components/QuestMapSection';
import { PowerUpsSection } from './components/PowerUpsSection';
import { RecruiterView } from './components/RecruiterView';

const CURRENT_YEAR = new Date().getFullYear();

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('quest-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function ContactTile({ icon, label, value, href, placeholderHint }) {
  const isExternal = href && /^https?:\/\//i.test(href);
  const content = (
    <>
      <span className="skill-icon-box" style={{ flexShrink: 0 }}>
        <PixelIcon name={icon} size={20} />
      </span>
      <span>
        <span className="contact-tile-title">{label}</span>
        <span className="contact-tile-sub">{href ? value : placeholderHint}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noreferrer' : undefined}
        className="contact-tile"
      >
        {content}
      </a>
    );
  }

  return <div className="contact-tile contact-tile--placeholder">{content}</div>;
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [recruiterMode, setRecruiterMode] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('quest-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const toggleRecruiterMode = () => {
    setRecruiterMode((prev) => !prev);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { name, shortTagline, availabilityBadge, images, nav, about, links, contact, footer } =
    portfolioContent;

  return (
    <div className="app-shell">
      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#about"
            className="brand"
            onClick={(e) => {
              if (recruiterMode) {
                e.preventDefault();
                setRecruiterMode(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <span className="brand-icon">
              <PixelIcon name="tree" size={20} />
            </span>
            <span className="brand-name">{name}</span>
          </a>

          {!recruiterMode && (
            <nav className="header-nav" aria-label="Primary navigation">
              <a href="#about">{nav.about}</a>
              <a href="#levels">{nav.levels}</a>
              <a href="#power-ups">{nav.powerUps}</a>
              <a href="#contact">{nav.contact}</a>
            </nav>
          )}

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={toggleRecruiterMode}
              aria-pressed={recruiterMode}
            >
              <PixelIcon name={recruiterMode ? 'tree' : 'briefcase'} size={14} />
              <span>{recruiterMode ? nav.questButton : nav.recruiterButton}</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              <PixelIcon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content: Quest View OR Minimal Recruiter View */}
      {recruiterMode ? (
        <RecruiterView content={portfolioContent} onBack={toggleRecruiterMode} />
      ) : (
        <main>
          {/* About Me / Hero */}
          <section id="about" className="hero">
            <HeroForestBackdrop />
            <div className="container hero-grid">
              <Reveal>
                <div className="hero-badge">
                  <PixelIcon name="spark" size={14} />
                  <span>{availabilityBadge}</span>
                </div>

                <h1 className="hero-title">{about.headline}</h1>
                <p className="hero-role">{shortTagline}</p>
                <p className="hero-intro">{about.intro}</p>

                <div className="hero-actions">
                  <a href="#levels" className="btn btn-primary">
                    {about.primaryCta}
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={toggleRecruiterMode}
                  >
                    {about.secondaryCta}
                  </button>
                </div>

                <div className="quick-facts">
                  {about.quickFacts.map((fact) => (
                    <div key={fact.label} className="fact-pill">
                      <span className="fact-label">{fact.label}</span>
                      <span className="fact-value">{fact.value}</span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={120} className="portrait-wrap">
                <div className="portrait-card">
                  <span className="portrait-accent portrait-accent--tl" aria-hidden="true">
                    <PixelIcon name="leaf" size={20} />
                  </span>
                  <div className="portrait-frame">
                    <img src={images.profilePhoto} alt={images.profilePhotoAlt} />
                  </div>
                  <span className="portrait-accent portrait-accent--br" aria-hidden="true">
                    <PixelIcon name="campfire" size={20} />
                  </span>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Project Levels (Interactive Forest Quest Map) */}
          <QuestMapSection
            section={portfolioContent.levelsSection}
            projects={portfolioContent.projects}
          />

          {/* Skill Power-Ups (Collectible) */}
          <PowerUpsSection
            section={portfolioContent.skillsSection}
            skills={portfolioContent.skills}
          />

          {/* Contact Section */}
          <section id="contact" className="section">
            <div className="container">
              <Reveal>
                <div className="contact-card">
                  <span className="eyebrow">
                    <PixelIcon name="mail" size={16} />
                    {contact.eyebrow}
                  </span>
                  <h2 className="section-title">{contact.title}</h2>
                  <p className="section-subtitle">{contact.subtitle}</p>

                  <div className="contact-grid">
                    <ContactTile
                      icon="mail"
                      label={contact.emailLabel}
                      value={links.email}
                      href={links.email ? `mailto:${links.email}` : ''}
                      placeholderHint={contact.placeholderHint}
                    />
                    <ContactTile
                      icon="compass"
                      label={contact.githubLabel}
                      value={links.github}
                      href={links.github}
                      placeholderHint={contact.placeholderHint}
                    />
                    <ContactTile
                      icon="scroll"
                      label={contact.linkedinLabel}
                      value={links.linkedin}
                      href={links.linkedin}
                      placeholderHint={contact.placeholderHint}
                    />
                    <ContactTile
                      icon="briefcase"
                      label={contact.resumeLabel}
                      value="View / Download Resume"
                      href={links.resume}
                      placeholderHint={contact.placeholderHint}
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </main>
      )}

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {CURRENT_YEAR} {name}
          </span>
          <span>{footer.note}</span>
        </div>
      </footer>
    </div>
  );
}
