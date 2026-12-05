import { profile, technicalAreas } from '../data/content.js';
import Icon from '../components/Icon.jsx';
import Sparkle from '../components/Sparkle.jsx';
import NetworkBackdrop from '../components/NetworkBackdrop.jsx';

export default function Home({ onNavigate, theme }) {
  return (
    <section id="home" data-section className="section section--home" aria-labelledby="home-title">
      <NetworkBackdrop theme={theme} variant="home" />

      <div className="home__grid">
        <div className="home__copy">
          <p className="eyebrow">Hello, I&rsquo;m</p>
          <h1 id="home-title" className="display display--hero">Heshani Dias</h1>
          <p className="hero-role">AI/ML Undergraduate</p>
          <p className="hero-lede">{profile.tagline}</p>
          <ul className="hero-areas" aria-label="Technical areas">
            {technicalAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <a
            className="btn btn--ghost"
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
          >
            Explore My Journey
            <Icon name="arrowRight" size={18} />
          </a>
        </div>

        
<div className="home__art">
  
<div className="home__portrait">
  <img
    src={`${import.meta.env.BASE_URL}assets/profile-${theme === 'dark' ? 'dark' : 'light'}.jpg`}
    alt="Portrait of Heshani Dias"
    width="788"
    height="1025"
    fetchPriority="high"
  />
</div>


  <Sparkle className="sparkle--a" size={20} />
  <Sparkle className="sparkle--b" size={12} />
  <Sparkle className="sparkle--c" size={15} />
</div>

      </div>
    </section>
  );
}
