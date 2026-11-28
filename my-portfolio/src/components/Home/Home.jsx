import LetterReveal from "../LetterReveal.jsx";

function Home() {
  return (
    <section id="home"className="hero">
  <div className="hero-content">
    <p className="hero-badge">
      <span className="status-dot" />
      CSE Student · Aspiring Web Developer
    </p>

    <p className="hero-intro">Hello, I&apos;m</p>

  <h1>
  <span className="hero-name-line">
    <LetterReveal parts={[{ text: "Priyanka Halim" }]} />
  </span>

  <span className="hero-name-line">
    <LetterReveal
      parts={[{ text: "Samia.", italic: true }]}
      startDelay={500}
    />
  </span>
</h1>
    <h2>Undergraduate CSE Student</h2>

    <p className="hero-description">
      Passionate about learning, teaching, and creating meaningful digital
      experiences. I&apos;m currently learning web development and building
      hands-on projects with HTML, CSS, JavaScript, and React.
    </p>

    <div className="hero-actions">
      <a href="#projects" className="hero-primary">
        View My Projects <span aria-hidden="true">→</span>
      </a>

      <a href="#about" className="hero-secondary">
        About Me
      </a>
    </div>
  </div>
</section>

  );
}

export default Home;