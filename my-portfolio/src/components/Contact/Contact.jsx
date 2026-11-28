import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import LetterReveal from "../LetterReveal.jsx";

function Contact() {
  return (
     <section id="contact" className="section contact">
  <p className="section-kicker"><LetterReveal parts={[{ text: "LET'S CONNECT" }]} /></p>
  <h2>
   <LetterReveal
  parts={[
    { text: "Let's make something " },
    { text: "meaningful.", italic: true },
  ]}
  startDelay={500}
/> 
  </h2>
  <p className="contact-description">
    Reach out by email or connect with me on GitHub and LinkedIn.
  </p>

  <div className="contact-links">
    <a className="contact-link" href="mailto:priyankahalim422@gmail.com">
      <span className="contact-mark"><FaEnvelope aria-hidden="true" /></span>
      <span className="contact-label">
        <strong>Email</strong>
        <small>priyankahalim422@gmail.com</small>
      </span>
      <span className="contact-arrow" aria-hidden="true">↗</span>
    </a>

    <a
      className="contact-link"
      href="https://github.com/priyanka837"
      target="_blank"
      rel="noreferrer"
    >
      <span className="contact-mark">
  <FaGithub aria-hidden="true" />
</span>
      <span className="contact-label">
        <strong>GitHub</strong>
        <small>@priyanka837</small>
      </span>
      <span className="contact-arrow" aria-hidden="true">↗</span>
    </a>

    <a
      className="contact-link"
      href="https://www.linkedin.com/in/priyanka-halim-samia-11331b2a2/"
      target="_blank"
      rel="noreferrer"
    >
      <span className="contact-mark"><FaLinkedin aria-hidden="true" /></span>
      <span className="contact-label">
        <strong>LinkedIn</strong>
        <small>Priyanka Halim Samia</small>
      </span>
      <span className="contact-arrow" aria-hidden="true">↗</span>
    </a>
  </div>
</section>
  );
}

export default Contact;