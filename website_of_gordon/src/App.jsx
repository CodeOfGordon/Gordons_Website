import './App.css';
import HomeIntroduction from './components/Biography/HomeIntroduction.jsx';
import AboutMe from './components/About-Me/AboutMe.jsx';
import Skills from './components/Skills/Skills.jsx';
import WorkExperience from './components/WorkExperience/WorkExperience.jsx';
import Projects from './components/Experience/Experience.jsx';
import DragonBridge from './components/DragonBridge/DragonBridge.jsx';
import { useState } from 'react';
import { LuMoon, LuSun } from 'react-icons/lu';

const THEME_COLORS = { light: '#fafcff', dark: '#0b1420' };

function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [theme, setTheme] = useState(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]').setAttribute('content', THEME_COLORS[next]);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked (e.g. private mode); the choice then lasts until reload.
    }
    setTheme(next);
  }

  return (
    <div id="App">
      <nav id="navbar-wrapper">
        <a className="site-mark" href="#home-introduction-wrapper" onClick={() => setNavOpen(false)}>
          Gordon Huynh
        </a>
        <button
          id="hamburger"
          aria-label="Toggle navigation"
          aria-expanded={navOpen}
          aria-controls="navbar"
          onClick={() => setNavOpen(!navOpen)}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
        <ul id="navbar" className={navOpen ? 'open' : ''}>
          <li><a href="#home-introduction-wrapper" onClick={() => setNavOpen(false)}>Home</a></li>
          <li><a href="#about-me-wrapper" onClick={() => setNavOpen(false)}>About me</a></li>
          <li><a href="#work-experience-wrapper" onClick={() => setNavOpen(false)}>Experience</a></li>
          <li><a href="#skills-wrapper" onClick={() => setNavOpen(false)}>Skills</a></li>
          <li><a href="#projects-wrapper" onClick={() => setNavOpen(false)}>Projects</a></li>
        </ul>
        <button
          id="theme-toggle"
          type="button"
          aria-label={theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode'}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
        </button>
      </nav>

      <main>
        <HomeIntroduction/>

        <DragonBridge/>

        <AboutMe/>
        <WorkExperience/>
        <Skills/>
        <Projects/>
      </main>
    </div>
  );
}

export default App;
