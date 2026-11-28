import LetterReveal from "../LetterReveal.jsx";
import { FaChalkboardTeacher, FaJava } from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiHtml5,
  SiJavascript,
  SiReact,
} from "react-icons/si";

function Skills() {
  return (
     <section id="skills" className="section">
  <p className="section-kicker"><LetterReveal parts={[{ text: "TOOLS & TECHNOLOGIES" }]} /></p>
<h2><LetterReveal
  parts={[{ text: "Skills I'm building." }]}
  startDelay={700}
/></h2>

  
 <div className="skills-container">
  <div className="skill-card">
    <SiHtml5 className="skill-icon html-icon" />
    <strong>HTML</strong>
    <small>Web structure</small>
  </div>

  <div className="skill-card">
    <SiCss className="skill-icon css-icon" />
    <strong>CSS</strong>
    <small>Web styling</small>
  </div>

  <div className="skill-card">
    <SiJavascript className="skill-icon javascript-icon" />
    <strong>JavaScript</strong>
    <small>Programming</small>
  </div>

  <div className="skill-card">
    <SiReact className="skill-icon react-icon" />
    <strong>React</strong>
    <small>Frontend</small>
  </div>

  <div className="skill-card">
    <SiC className="skill-icon c-icon" />
    <strong>C</strong>
    <small>Programming language</small>
  </div>

  <div className="skill-card">
    <SiCplusplus className="skill-icon cpp-icon" />
    <strong>C++</strong>
    <small>Programming language</small>
  </div>

  
  <div className="skill-card">
    <FaJava className="skill-icon java-icon" />
    <strong>Java</strong>
    <small>Programming language</small>
  </div>

  <div className="skill-card">
    <FaChalkboardTeacher className="skill-icon teaching-icon" />
    <strong>Teaching</strong>
    <small>Communication</small>
  </div>
</div>
</section>

  );
}

export default Skills;