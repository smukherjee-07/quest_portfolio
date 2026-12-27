import React, { useState } from 'react';
import { PixelIcon } from './PixelIcons';
import { Reveal } from './Reveal';

export function PowerUpsSection({ section, skills }) {
  const [collectedIds, setCollectedIds] = useState([]);
  const [lastPopped, setLastPopped] = useState(null);

  const toggleSkill = (id) => {
    setCollectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      setLastPopped(id);
      return [...prev, id];
    });
  };

  const collectAll = () => {
    setCollectedIds(skills.map((skill) => skill.id));
  };

  const resetAll = () => {
    setCollectedIds([]);
    setLastPopped(null);
  };

  const percent = skills.length
    ? Math.round((collectedIds.length / skills.length) * 100)
    : 0;

  return (
    <section id="power-ups" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">
              <PixelIcon name="gem" size={16} />
              {section.eyebrow}
            </span>
            <h2 className="section-title">{section.title}</h2>
            <p className="section-subtitle">{section.subtitle}</p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="powerup-toolbar">
            <div className="progress-wrap">
              <span className="progress-label">
                {collectedIds.length} / {skills.length} collected
              </span>
              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Collected skill power-ups"
              >
                <div className="progress-fill" style={{ width: `${percent}%` }} />
              </div>
            </div>

            <div className="powerup-actions">
              {collectedIds.length < skills.length ? (
                <button type="button" className="btn btn-primary btn-compact" onClick={collectAll}>
                  {section.collectAllLabel}
                </button>
              ) : (
                <button type="button" className="btn btn-ghost btn-compact" onClick={resetAll}>
                  {section.resetLabel}
                </button>
              )}
            </div>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => {
              const isCollected = collectedIds.includes(skill.id);
              const isPopping = lastPopped === skill.id && isCollected;

              return (
                <button
                  key={skill.id}
                  type="button"
                  className={`skill-card ${isCollected ? 'is-collected' : ''}`}
                  onClick={() => toggleSkill(skill.id)}
                  aria-pressed={isCollected}
                >
                  <div className="skill-card-head">
                    <span className={`skill-icon-box ${isPopping ? 'powerup-pop' : ''}`}>
                      <PixelIcon name={skill.icon} size={24} />
                    </span>
                    <span className="skill-status">
                      {isCollected ? section.collectedStatus : section.uncollectedStatus}
                    </span>
                  </div>

                  <h3 className="skill-name">{skill.name}</h3>
                  <span className="skill-category">{skill.category}</span>
                  <p className="skill-note">{skill.note}</p>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
