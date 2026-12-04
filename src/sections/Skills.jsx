import { useState } from 'react';
import { skills } from '../data/content.js';
import Section from '../components/Section.jsx';
import Icon from '../components/Icon.jsx';

export default function Skills() {
  const [activeId, setActiveId] = useState(null);
  const active = skills.find((s) => s.id === activeId) || null;

  const toggle = (id) => {
    const opening = activeId !== id;
    setActiveId(opening ? id : null);
    if (opening && window.matchMedia('(max-width: 860px)').matches) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById('skill-detail')?.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'nearest',
          });
        }, 420);
      });
    }
  };

  return (
    <Section id="skills" label="Skills">
      <div className="skills__grid">
        <div className="skills__copy reveal">
          <h2 id="skills-title" className="display">
            Skills{' '}
            <br />
            & Beyond.
          </h2>
          <p className="lede">Turning knowledge into impact.</p>
          <p className="body body--muted skills__hint">
            Select a category to reveal the tools and technologies behind it.
          </p>
        </div>

        <div className="skills__panel reveal">
          <div className="skill-grid">
            {skills.map((category) => {
              const isOpen = activeId === category.id;
              return (
                <button
                  type="button"
                  key={category.id}
                  className={`skill-card ${isOpen ? 'is-open' : ''}`}
                  aria-expanded={isOpen}
                  aria-controls="skill-detail"
                  onClick={() => toggle(category.id)}
                >
                  <span className="skill-card__icon">
                    <Icon name={category.icon} size={20} />
                  </span>
                  <span className="skill-card__name">{category.name}</span>
                  <span className="skill-card__count">{category.tech.length}</span>
                  <Icon name="chevronDown" size={15} className="skill-card__chevron" />
                </button>
              );
            })}
          </div>

          <div id="skill-detail" className={`skill-detail ${active ? 'is-open' : ''}`} aria-live="polite">
            <div className="skill-detail__inner">
              {active && (
                <>
                  <div className="skill-detail__head">
                    <span className="skill-detail__title">{active.name}</span>
                    <span className="skill-detail__count">{active.tech.length} technologies</span>
                  </div>
                  <ul className="chips">
                    {active.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
