import { about, personalityTraits, profile } from '../data/content.js';
import Section from '../components/Section.jsx';
import Icon from '../components/Icon.jsx';
import Sparkle from '../components/Sparkle.jsx';

export default function About({ onNavigate }) {
  return (
    <Section id="about" label="About">
      <div className="about__grid">
        <div className="about__aside reveal">
          <div className="about__titles">
            <h2 id="about-title" className="display">
              About{' '}
              <br />
              Me.
            </h2>
            <p className="lede">
              Rooted in optimism,
              <br />
              driven by ambition.
            </p>
          </div>

          <div className="portrait">
            <div className="portrait__frame">
              <div className="portrait__inner">
                <img
                  src={`${import.meta.env.BASE_URL}assets/profile.jpg`}
                  alt="Portrait of Heshani Dias"
                  width="788"
                  height="1025"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <Sparkle className="portrait__sparkle" size={14} />
          </div>
        </div>

        <div className="about__copy reveal">
          <p className="body">{about.intro}</p>
          <p className="body body--muted">{about.body}</p>

          <div className="about__actions">
            <a className="btn btn--solid" href={profile.cv} download="Heshani_Dias_CV.pdf">
              <Icon name="download" size={17} />
              Download CV
            </a>
            <button
              type="button"
              className="link-arrow"
              onClick={() => onNavigate('education')}
            >
              Learn more
              <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </div>

        <div className="about__panel reveal">
          <ul className="about-traits" aria-label="Personality highlights">
            {personalityTraits.map((trait) => (
              <li key={trait.id} className="trait-card">
                <span className="trait-card__icon">
                  <Icon name={trait.icon} size={14} />
                </span>
                <div className="trait-card__body">
                  <h3 className="trait-card__title">{trait.title}</h3>
                  <p className="trait-card__desc">{trait.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
