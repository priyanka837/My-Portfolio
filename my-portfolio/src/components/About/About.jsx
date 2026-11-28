import profilePhoto from "../../assets/profile.jpg";
import LetterReveal from "../LetterReveal.jsx";

function About() {
  return (
     <section id="about" className="section about">
  <div className="about-content">
    <div className="about-photo-wrap">
      <img
        src={profilePhoto}
        alt="Priyanka Halim Samia"
        className="profile-photo"
      />
      <span className="photo-glow" />
    </div>

    <div className="about-text">
      <p className="section-kicker"><LetterReveal parts={[{ text: "A LITTLE ABOUT ME" }]}/> </p>
      <h2><LetterReveal
    parts={[
      { text: "Curious mind. " },
      { text: "Creative spirit.", italic: true },
    ]}
    startDelay={650}
  /></h2>

      <p>
        I am an undergraduate Computer Science and Engineering student
        interested in teaching and learning new technologies. I enjoy
        developing my skills and exploring creative ideas through technology.
      </p>

      <p>
        I&apos;m also an aspiring web developer, currently learning HTML, CSS,
        JavaScript, and React while building hands-on projects.
      </p>

      <div className="about-tags">
        <span>Web Development</span>
        
        <span>Teaching</span>
        <span>Learning by Building</span>
      </div>
    </div>
  </div>
</section>
  );
}

export default About;