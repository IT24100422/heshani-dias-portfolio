import { education } from '../data/content.js';
import Section from '../components/Section.jsx';
import Sparkle from '../components/Sparkle.jsx';

function EducationBackdrop({ theme }) {
  return (
    <div className="education-bg" aria-hidden="true">
      <div className="education-bg__stage">
        <img
          className={`education-bg__img education-bg__img--light ${theme === 'light' ? 'is-active' : ''}`}
          src={`${import.meta.env.BASE_URL}assets/education-light.jpg`}
          alt=""
          width="511"
          height="576"
          decoding="async"
        />
        <img
          className={`education-bg__img education-bg__img--dark ${theme === 'dark' ? 'is-active' : ''}`}
          src={`${import.meta.env.BASE_URL}assets/education-dark.jpg`}
          alt=""
          width="511"
          height="576"
          decoding="async"
        />
      </div>
    </div>
  );
}

export default function Education({ theme }) {
  return (
    <Section id="education" label="Education" backdrop={<EducationBackdrop theme={theme} />}>
      <div className="education__grid">
        <div className="education__copy reveal">
          <h2 id="education-title" className="display">
            My{' '}
            <br />
            Education.
          </h2>
          <p className="lede">A journey of continuous learning.</p>

          <ol className="timeline">
            {education.map((item) => (
              <li className="timeline__item" key={item.title}>
                <span className="timeline__dot" aria-hidden="true" />
                <p className="timeline__period">{item.period}</p>
                <div className="timeline__content">
                  <h3>{item.title}</h3>
                  <p className="timeline__place">{item.place}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="education__accents" aria-hidden="true">
          <Sparkle className="education__sparkle" size={14} />
          <span className="education__plus">+</span>
        </div>
      </div>
    </Section>
  );
}
