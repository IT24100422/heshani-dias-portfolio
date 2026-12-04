import { useCallback, useEffect, useRef, useState } from 'react';
import { nav } from './data/content.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './sections/Home.jsx';
import About from './sections/About.jsx';
import Education from './sections/Education.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Research from './sections/Research.jsx';
import Certifications from './sections/Certifications.jsx';
import Contact from './sections/Contact.jsx';

const STORE_KEY = 'hd-theme';

function getInitialTheme() {
  try {
    const stored = localStorage.getItem(STORE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialTab() {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '');
  return nav.some((item) => item.id === hash) ? hash : 'home';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [active, setActive] = useState(getInitialTab);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollRef = useRef(null);
  const prefersReducedMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORE_KEY, theme);
    } catch {
      /* storage unavailable */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0d20' : '#f2f0ea');
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '');
      if (nav.some((item) => item.id === next)) {
        setActive(next);
        setMenuOpen(false);
        scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const main = scrollRef.current;
    if (!main) return undefined;

    const reveals = Array.from(main.querySelectorAll('.reveal'));
    if (prefersReducedMotion.current) {
      reveals.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        reveals.forEach((el) => el.classList.add('is-in'));
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [active]);

  useEffect(() => {
    const main = scrollRef.current;
    if (!main) return undefined;
    if (menuOpen) main.style.overflow = 'hidden';
    else main.style.overflow = '';
    return () => {
      main.style.overflow = '';
    };
  }, [menuOpen]);

  const goTo = useCallback((id) => {
    if (!nav.some((item) => item.id === id)) return;
    setActive(id);
    setMenuOpen(false);
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }
    scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="app">
      <a className="skip-link" href="#about" onClick={(e) => { e.preventDefault(); goTo('about'); }}>
        Skip to content
      </a>

      <Header
        active={active}
        onNavigate={goTo}
        theme={theme}
        onToggleTheme={toggleTheme}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main className="scroll-area" ref={scrollRef} id="main" tabIndex={-1}>
        {active === 'home' && <Home onNavigate={goTo} theme={theme} />}
        {active === 'about' && <About onNavigate={goTo} />}
        {active === 'education' && <Education theme={theme} />}
        {active === 'skills' && <Skills />}
        {active === 'projects' && <Projects />}
        {active === 'research' && <Research />}
        {active === 'certifications' && <Certifications />}
        {active === 'contact' && <Contact theme={theme} />}
      </main>

      <Footer active={active} onNavigate={goTo} />
    </div>
  );
}
