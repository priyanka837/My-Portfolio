import LetterReveal from "../LetterReveal.jsx";
function Projects() {
  return (
     <section id="projects" className="section projects-section">
  <p className="section-kicker"><LetterReveal parts={[{ text: "SELECTED WORK" }]} /></p>
  <h2><LetterReveal
  parts={[{ text: "Projects I've been building." }]}
  startDelay={500}
/></h2>

  <div className="projects-grid">
    <article className="project-card">
      <div className="project-topline">
        <span className="project-number">01</span>
        <span className="project-type">Personal Website</span>
      </div>

      <h3>Portfolio Website</h3>
      <p>
        A responsive personal portfolio website developed using React, HTML,
        and CSS.
      </p>

      <div className="project-tech">
        <span>React</span>
        <span>HTML</span>
        <span>CSS</span>
      </div>
    </article>

    <article className="project-card">
      <div className="project-topline">
        <span className="project-number">02</span>
        <span className="project-type">Database Project</span>
      </div>

      <h3>Movie Ticket Booking System</h3>
      <p>
        A database-based movie ticket booking system developed using PHP,
        MySQL, and XAMPP.
      </p>

      <div className="project-tech">
        <span>PHP</span>
        <span>MySQL</span>
        <span>XAMPP</span>
      </div>
    </article>
  </div>
</section>
  );
}

export default Projects;