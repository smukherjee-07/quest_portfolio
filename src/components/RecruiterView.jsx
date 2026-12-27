import React from 'react';

function RecruiterLink({ label, href, primary = false }) {
  if (href) {
    const isExternal = /^https?:\/\//i.test(href);
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noreferrer' : undefined}
        className={`btn ${primary ? 'btn-primary' : 'btn-secondary'}`}
      >
        {label}
      </a>
    );
  }

  return (
    <span className="btn btn-ghost" aria-disabled="true" title="Add link in src/data/portfolioContent.js">
      {label} (add link)
    </span>
  );
}

export function RecruiterView({ content, onBack }) {
  const { name, shortTagline, location, images, about, projects, skills, links, recruiter } =
    content;

  return (
    <main className="container recruiter-page">
      <div className="recruiter-card">
        <div className="recruiter-header">
          <div>
            <h1 className="recruiter-name">{name}</h1>
            <p className="recruiter-role">
              {shortTagline} · {location}
            </p>
          </div>
          <div className="recruiter-avatar">
            <img src={images.profilePhoto} alt={images.profilePhotoAlt} />
          </div>
        </div>

        {/* Direct Links: Resume, GitHub, LinkedIn */}
        <div className="recruiter-links" aria-label="Key profile links">
          <RecruiterLink label="Resume" href={links.resume} primary />
          <RecruiterLink label="GitHub" href={links.github} />
          <RecruiterLink label="LinkedIn" href={links.linkedin} />
          {links.email && (
            <RecruiterLink label="Email" href={`mailto:${links.email}`} />
          )}
        </div>

        <section className="recruiter-section">
          <h2>{recruiter.summaryHeading}</h2>
          <p>{about.intro}</p>
        </section>

        <section className="recruiter-section">
          <h2>{recruiter.projectsHeading}</h2>
          <div className="recruiter-list">
            {projects.map((project) => (
              <article key={project.id} className="recruiter-project">
                <div className="recruiter-project-head">
                  <h3>{project.title}</h3>
                  <span className="recruiter-year">{project.year}</span>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '0.6rem', fontSize: '0.94rem' }}>
                  {project.summary}
                </p>
                {project.tools?.length > 0 && (
                  <div className="tag-row" style={{ marginBottom: project.liveUrl || project.repoUrl ? '0.75rem' : 0 }}>
                    {project.tools.map((tool, i) => (
                      <span key={i} className="tag">
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
                {(project.liveUrl || project.repoUrl) && (
                  <div className="level-actions">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-compact">
                        Live
                      </a>
                    )}
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-compact">
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="recruiter-section">
          <h2>{recruiter.skillsHeading}</h2>
          <div className="recruiter-skills">
            {skills.map((skill) => (
              <span key={skill.id} className="tag">
                {skill.name}
              </span>
            ))}
          </div>
        </section>

        <section className="recruiter-section">
          <h2>{recruiter.contactHeading}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1rem' }}>
            {links.email ? `Email: ${links.email}` : recruiter.missingLinkLabel}
          </p>
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            {recruiter.switchBackLabel}
          </button>
        </section>
      </div>
    </main>
  );
}
