import { useState } from "react";
import profilePhoto from "./assets/profile.jpg";
import "./App.css";
import Home from "./components/Home/Home.jsx";
import About from "./components/About/About.jsx";
import Skills from "./components/Skills/Skills.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Contact from "./components/Contact/Contact.jsx";
  import {FaChalkboardTeacher,
  FaEnvelope,
  FaGithub,
  FaJava,
  FaLinkedin,
} from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiHtml5,
  SiJavascript,
  SiReact,
} from "react-icons/si";
import LetterReveal from "./components/LetterReveal.jsx";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="portfolio">

      
<header className="site-header">
  <nav className="navbar" aria-label="Main navigation">
    <a className="brand" href="#home" aria-label="Priyanka, home">
      Priyanka<span>.</span>
    </a>

    <button
      className="menu-toggle"
      type="button"
      aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={menuOpen}
      onClick={() => setMenuOpen(!menuOpen)}
    >
      {menuOpen ? "×" : "☰"}
    </button>

    <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
      <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
      <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
      <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
      <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
      <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
        Contact
      </a>
    </div>
  </nav>
</header>
     <Home />
     <About />
     <Skills />

   <Projects />

   <Contact />

<footer className="site-footer">
  <div className="footer-inner">
    <a className="footer-brand" href="#home">
      Priyanka<span>.</span>
    </a>

    <p className="footer-note">Portfolio of Priyanka Halim Samia</p>

    <a className="back-to-top" href="#home">
      Back to top <span aria-hidden="true">↑</span>
    </a>
  </div>

  <p className="footer-copyright">
    © 2026 Priyanka Halim Samia. All rights reserved.
  </p>
</footer>
</div>
);
}

export default App;