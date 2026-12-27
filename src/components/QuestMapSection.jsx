import React, { useState } from 'react';
import { ExplorerSprite, PixelIcon } from './PixelIcons';
import { Reveal } from './Reveal';

function buildTrailPath(projects) {
  if (!projects.length) return '';
  if (projects.length === 1) {
    return `M ${projects[0].mapPosition.x} ${projects[0].mapPosition.y}`;
  }

  let d = `M ${projects[0].mapPosition.x} ${projects[0].mapPosition.y}`;
  for (let i = 1; i < projects.length; i += 1) {
    const prev = projects[i - 1].mapPosition;
    const curr = projects[i].mapPosition;
    const midX = (prev.x + curr.x) / 2;
    d += ` C ${midX} ${prev.y}, ${midX} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  return d;
}

export function QuestMapSection({ section, projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex] ?? projects[0];
  const trailPath = buildTrailPath(projects);

  if (!activeProject) return null;

  return (
    <section id="levels" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">
              <PixelIcon name="compass" size={16} />
              {section.eyebrow}
            </span>
            <h2 className="section-title">{section.title}</h2>
            <p className="section-subtitle">{section.subtitle}</p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="quest-layout">
            {/* Interactive Forest Map */}
            <div>
              <div
                className="quest-map"
                role="region"
                aria-label="Interactive forest quest project map"
              >
                <span className="map-hint">{section.helperText}</span>

                {/* Soft earthy hills + curved stepping-stone path */}
                <svg
                  className="quest-map-svg"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 0 76 Q 26 56 54 72 T 100 62 L 100 100 L 0 100 Z"
                    fill="var(--map-hill)"
                    opacity="0.7"
                  />
                  <path
                    d="M 0 88 Q 34 74 68 86 T 100 78 L 100 100 L 0 100 Z"
                    fill="var(--map-hill)"
                    opacity="0.95"
                  />
                  {/* Trail outline */}
                  <path
                    d={trailPath}
                    fill="none"
                    stroke="var(--map-path)"
                    strokeWidth="2.4"
                    strokeDasharray="2.2 2.4"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Subtle pixel-art tree accents */}
                <span className="map-decor" style={{ left: '6%', top: '20%' }}>
                  <PixelIcon name="tree" size={26} />
                </span>
                <span className="map-decor" style={{ left: '12%', top: '26%' }}>
                  <PixelIcon name="tree" size={20} />
                </span>
                <span className="map-decor" style={{ left: '54%', top: '16%' }}>
                  <PixelIcon name="tree" size={22} />
                </span>
                <span className="map-decor" style={{ right: '8%', bottom: '12%' }}>
                  <PixelIcon name="tree" size={28} />
                </span>
                <span className="map-decor" style={{ left: '34%', bottom: '10%' }}>
                  <PixelIcon name="mushroom" size={16} />
                </span>
                <span className="map-decor" style={{ right: '26%', top: '14%' }}>
                  <PixelIcon name="spark" size={14} />
                </span>

                {/* Level Nodes */}
                {projects.map((project, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      className={`level-node ${isActive ? 'is-active' : ''}`}
                      style={{
                        left: `${project.mapPosition.x}%`,
                        top: `${project.mapPosition.y}%`,
                      }}
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                      aria-label={`Level ${project.levelNumber}: ${project.title}`}
                    >
                      <span className="level-node-disc">
                        <PixelIcon name={project.icon} size={24} />
                      </span>
                      <span className="level-node-tag">LVL {project.levelNumber}</span>
                    </button>
                  );
                })}

                {/* Moving Explorer Character Sprite */}
                <div
                  className="explorer-token"
                  style={{
                    left: `${activeProject.mapPosition.x}%`,
                    top: `${activeProject.mapPosition.y}%`,
                  }}
                  aria-hidden="true"
                >
                  <ExplorerSprite size={40} className="explorer-float" />
                </div>
              </div>

              {/* Mobile-friendly level selector pills */}
              <div className="level-pills" role="tablist" aria-label="Choose a project level">
                {projects.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    className={`level-pill ${index === activeIndex ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    LVL {project.levelNumber}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Level Details Card */}
            <article className="level-card" aria-live="polite">
              <div className="level-card-top">
                <span className="level-meta">
                  <PixelIcon name={activeProject.icon} size={18} />
                  LEVEL {activeProject.levelNumber} · {activeProject.year}
                </span>
                <span className="level-biome-badge">{activeProject.biome}</span>
              </div>

              <h3 className="level-card-title">{activeProject.title}</h3>
              <p className="level-card-summary">{activeProject.summary}</p>

              {activeProject.highlights?.length > 0 && (
                <ul className="level-highlights">
                  {activeProject.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {activeProject.tools?.length > 0 && (
                <div className="tag-row">
                  {activeProject.tools.map((tool, idx) => (
                    <span key={idx} className="tag">
                      {tool}
                    </span>
                  ))}
                </div>
              )}

              <div className="level-actions">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    Live Demo
                  </a>
                )}
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    Source Code
                  </a>
                )}
                {!activeProject.liveUrl && !activeProject.repoUrl && (
                  <span className="placeholder-note">{section.emptyLinksNote}</span>
                )}
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
