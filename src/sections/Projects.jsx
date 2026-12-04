import { useState } from 'react';
import { projects } from '../data/content.js';
import Section from '../components/Section.jsx';
import Icon from '../components/Icon.jsx';
import Modal from '../components/Modal.jsx';

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <Section id="projects" label="Projects">
      <div className="projects__grid">
        <div className="projects__copy reveal">
          <h2 id="projects-title" className="display">
            Featured{' '}
            <br />
            Projects.
          </h2>
          <p className="lede">Ideas in action.</p>
          <p className="body body--muted">
            A collection of projects where I apply AI, build impactful solutions, and explore new technologies.
          </p>
          <p className="projects__count">
            <span>{String(projects.length).padStart(2, '0')}</span> projects · 2024 — 2026
          </p>
        </div>

        <div className="projects__panel reveal">
          <div className="project-grid">
            {projects.map((project, index) => (
              <article key={project.id} className={`project-card project-card--${project.visual}`}>
                {project.image && (
                  <img src={project.image} alt="" width="1024" height="1024" loading="lazy" />
                )}
                <span className="project-card__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="project-card__body">
                  <span className="project-card__name">{project.cardName || project.name}</span>
                  <span className="project-card__tagline">{project.tagline}</span>
                </span>
                {project.repo && (
                  <a
                    className="project-card__repo"
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`View ${project.name} source code on GitHub`}
                    aria-label={`View ${project.name} source code on GitHub`}
                  >
                    <Icon name="github" size={14} />
                  </a>
                )}
                <span className="project-card__arrow">
                  <Icon name="arrowUpRight" size={15} />
                </span>
                {project.status && <span className="project-card__status">{project.status}</span>}
                <button
                  type="button"
                  className="project-card__open"
                  onClick={() => setSelected(project)}
                  aria-haspopup="dialog"
                  aria-label={`View details for ${project.name}`}
                />
              </article>
            ))}
          </div>
        </div>
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} labelledBy="project-modal-title">
        {selected && (
          <div className="project-modal">
            <div className={`project-modal__media project-modal__media--${selected.visual}`}>
              {selected.image ? (
                <img src={selected.image} alt="" width="1024" height="1024" />
              ) : (
                <span className="project-modal__monogram">{selected.name.charAt(0)}</span>
              )}
            </div>
            <div className="project-modal__body">
              <p className="eyebrow">{selected.status || 'Project'}</p>
              <h3 id="project-modal-title">{selected.name}</h3>
              <p className="project-modal__tagline">{selected.tagline}</p>
              <p className="project-modal__description">{selected.description}</p>
              {selected.features?.length > 0 && (
                <>
                  <h4 className="project-modal__label">Key features</h4>
                  <ul className="project-modal__features">
                    {selected.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </>
              )}
              {selected.tech?.length > 0 && (
                <>
                  <h4 className="project-modal__label">Technologies</h4>
                  <ul className="chips">
                    {selected.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </>
              )}
              {selected.link && (
                <a className="btn btn--solid" href={selected.link} target="_blank" rel="noopener noreferrer">
                  View project
                  <Icon name="arrowUpRight" size={16} />
                </a>
              )}
              {selected.repo && (
                <a className="btn btn--ghost" href={selected.repo} target="_blank" rel="noopener noreferrer">
                  View Source Code
                  <Icon name="github" size={16} />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </Section>
  );
}
