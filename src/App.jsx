import "./App.css";
import NetworkSphere from "./NetworkSphere";
import portrait from "./assets/linkedin.webp";
import { useState } from "react";
import Projects from "./Projects";
import Certifications from "./Certifications";

const greetingStart = "hi, it's ";
const greetingName = "mahima.";
const greeting = greetingStart + greetingName;
const startDelay = 100;
const letterDelay = 80;

function TypedGreeting() {
  function renderLetters(text, offset = 0) {
    return [...text].map((letter, index) => (
      <span
        key={index}
        className="greeting-letter"
        style={{
          "--reveal-delay": `${startDelay + (offset + index) * letterDelay}ms`,
        }}
      >
        {letter}
      </span>
    ));
  }

  return (
    <h1 id="hero-heading" aria-label={greeting}>
      <span className="greeting-text" aria-hidden="true">
        {renderLetters(greetingStart)}
        <span className="greeting-name">
          {renderLetters(greetingName, greetingStart.length)}
          <span
            className="greeting-final-caret"
            style={{
              "--cursor-delay": `${startDelay + greeting.length * letterDelay}ms`,
            }}
          />
        </span>
      </span>
    </h1>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutTab, setAboutTab] = useState("skills");
  return (
    <>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="site-nav-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
          <a
            className="site-logo"
            href="#home"
            onClick={() => setMenuOpen(false)}
            aria-label="Mahima, home"
          >
            mahima<span>.</span>
          </a>

          <div
            className="site-nav-menu"
            id="site-nav-menu"
            data-open={menuOpen}
          >
            <ul className="nav-links">
              <li>
                <a href="#about" onClick={() => setMenuOpen(false)}>
                  about
                </a>
              </li>
              <li>
                <a href="#experience" onClick={() => setMenuOpen(false)}>
                  experience
                </a>
              </li>
              <li>
                <a href="#projects" onClick={() => setMenuOpen(false)}>
                  projects
                </a>
              </li>
              <li>
                <a href="#certifications" onClick={() => setMenuOpen(false)}>
                  certifications
                </a>
              </li>
            </ul>

            <div className="nav-socials">
              <a
                href="https://github.com/mahimaparekh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <i className="fa-brands fa-github" aria-hidden="true" />
              </a>

              <a
                href="https://instagram.com/mahimaparekh10"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram" aria-hidden="true" />
              </a>

              <a
                href="https://linkedin.com/in/mahimaparekh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin" aria-hidden="true" />
              </a>

              <a
                href="https://leetcode.com/u/mahima1098/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
              >
                <img
                  src="https://cdn.simpleicons.org/leetcode/51495f"
                  alt=""
                  width={16}
                  height={16}
                />
              </a>

              <a href="mailto:mahima98parekh@gmail.com" aria-label="Email">
                <i className="fa-regular fa-envelope" aria-hidden="true" />
              </a>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <TypedGreeting />

            <p className="hero-description">
              I'm a Computer Science graduate with a background in Mathematics,
              currently pursuing my M.Tech in AI/ML at Ahmedabad University. I
              enjoy exploring intelligent systems, experimenting with computer
              vision and building things that make me curious. When I'm not
              coding, you'll probably find me reading, sketching or overthinking
              an idea.
            </p>

            <a className="hero-contact" href="mailto:mahima98parekh@gmail.com">
              Let’s connect.
            </a>
          </div>

          <NetworkSphere />
        </section>

        <section
          className="about-section"
          id="about"
          aria-labelledby="about-heading"
        >
          <div className="about-overview">
            <div className="about-copy">
              <h2 id="about-heading" className="about-heading">
                about me
              </h2>
              <p>
                I'm currently working on my master's thesis in whole-heart
                segmentation, investigating how anatomical knowledge can improve
                the way deep learning models interpret cardiac images. My
                research focuses on segmenting seven structures of the heart
                from 3D CT and MRI scans, exploring how models can use the
                heart's anatomical relationships to produce more accurate and
                meaningful segmentations. It's an intersection of medical
                imaging, computer vision and deep learning, with the broader
                goal of making automated cardiac image analysis more reliable.
              </p>
            </div>

            <img
              className="hero-portrait"
              src={portrait}
              alt="Portrait of Mahima Parekh"
              width={1254}
              height={1254}
              loading="lazy"
            />
          </div>

          <div className="about-details-switcher">
            <div
              className="about-detail-options"
              role="group"
              aria-label="About me details"
            >
              {["skills", "education", "others"].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={aboutTab === topic}
                  aria-controls={`about-${topic}-panel`}
                  onClick={() => setAboutTab(topic)}
                >
                  {topic}
                </button>
              ))}
            </div>

            <div className="about-detail-panels">
              <div id="about-skills-panel" hidden={aboutTab !== "skills"}>
                <div className="about-skills-section">
                  <dl className="about-skill-categories">
                    <div>
                      <dt>Languages</dt>
                      <dd>
                        Python, C/C++ JavaScript, SQL, HTML/CSS, TypeScript,
                        Java
                      </dd>
                    </div>

                    <div>
                      <dt>ML / deep learning &amp; computer vision</dt>
                      <dd>
                        TensorFlow/Keras, PyTorch, scikit-learn, Hugging Face
                        Transformers, Ultralytics YOLO, SAHI (tiling inference),
                        OpenCV, Noise2Noise / Noise2Void, pandas, NumPy,
                        Matplotlib, Seaborn, Optuna, SHAP, SciPy, CUDA,
                        scikit-image
                      </dd>
                    </div>

                    <div>
                      <dt>Web &amp; backend frameworks</dt>
                      <dd>React.js, ESLint, Node.js</dd>
                    </div>

                    <div>
                      <dt>Databases &amp; messaging</dt>
                      <dd>MySQL, MS SQL Server</dd>
                    </div>

                    <div>
                      <dt>DevOps &amp; servers</dt>
                      <dd>
                        AWS (Elastic Services, RDS, SageMaker, LightSail),
                        Prometheus / Grafana, OpenStack, Ansible, Kolla
                      </dd>
                    </div>

                    <div>
                      <dt>Tools &amp; platforms</dt>
                      <dd>
                        Git / GitHub , LaTeX, JupyterLab, Jupyter Notebook,
                        Tableau, Power BI, Postman , Ubuntu / Windows Server
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div id="about-education-panel" hidden={aboutTab !== "education"}>
                <div className="about-education">
                  <p>
                    <strong>M.Tech in Computer Science and Engineering</strong>
                    <br />
                    Ahmedabad University · Ahmedabad, India
                    <br />
                    AI/ML specialization · In progress
                    <br />
                    CGPA 3.40/4.00
                  </p>

                  <p>
                    <strong>B.Sc. in Computer Science and Mathematics</strong>
                    <br />
                    University of the South Pacific · Suva, Fiji
                    <br />
                    Graduated in 2022 · GPA 4.33/4.50
                  </p>
                </div>
              </div>

              <div id="about-hobbies-panel" hidden={aboutTab !== "others"}>
                <div className="about-hobbies">
                  <p>
                    When I'm not busy convincing my code to work, I'm usually
                    reading a book, scribbling in a notebook, or attempting to
                    cover a song on my ukulele. I enjoy writing, doodling, and
                    urban sketching (making ordinary streets look a little more
                    alive). I also have a soft spot for suspense films, plot
                    twists, and occasionally going outside to touch grass.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Projects />
        <Certifications />
      </main>
    </>
  );
}
