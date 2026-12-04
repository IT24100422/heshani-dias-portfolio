import { nav, profile } from '../data/content.js';
import Icon from './Icon.jsx';

export default function Footer({ active = 'home', onNavigate }) {
  const index = Math.max(0, nav.findIndex((item) => item.id === active));
  const prev = index > 0 ? nav[index - 1] : null;
  const next = index < nav.length - 1 ? nav[index + 1] : null;

  return (
    <footer className="site-footer">
      <div className="site-footer__start">
        <button
          type="button"
          className="site-footer__pager"
          onClick={() => prev && onNavigate(prev.id)}
          disabled={!prev}
          aria-label={prev ? `Previous section: ${prev.label}` : 'Previous section'}
        >
          <Icon name="chevronDown" size={14} className="pager-arrow pager-arrow--prev" />
          {prev && <span className="pager-float">Previous · {prev.label}</span>}
        </button>
        <p className="site-footer__copy">© Heshani Dias. All rights reserved.</p>
      </div>

      <div className="site-footer__end">
        <p className="site-footer__motto">{profile.motto}</p>

        <div className="site-footer__social" aria-label="Social links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" size={17} />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Icon name="github" size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Icon name="mail" size={17} />
          </a>
        </div>

        <button
          type="button"
          className="site-footer__pager"
          onClick={() => next && onNavigate(next.id)}
          disabled={!next}
          aria-label={next ? `Next section: ${next.label}` : 'Next section'}
        >
          <Icon name="chevronDown" size={14} className="pager-arrow pager-arrow--next" />
          {next && <span className="pager-float">Next · {next.label}</span>}
        </button>
      </div>
    </footer>
  );
}