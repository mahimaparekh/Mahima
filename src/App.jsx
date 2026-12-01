import "./App.css";
import NetworkSphere from "./NetworkSphere";
import portrait from "./assets/linkedin.webp";
import { useEffect, useState } from "react";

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
  return (
    <>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="site-logo" href="#home" aria-label="Mahima, home">
            mahima<span>.</span>
          </a>

          <ul className="nav-links">
            <li>
              <a href="#about">about</a>
            </li>
            <li>
              <a href="#experience">experience</a>
            </li>
            <li>
              <a href="#projects">projects</a>
            </li>
            <li>
              <a href="#certifications">certifications</a>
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
        </nav>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <TypedGreeting />

            <p className="hero-tagline">
              full-time coder, part-time overthinker.
            </p>

            <p className="hero-description">
              I'm a Computer Science graduate with a background in Mathematics,
              currently pursuing my M.Tech in AI/ML at Ahmedabad University. I
              enjoy exploring intelligent systems, experimenting with computer
              vision and building things that make me curious. When I'm not
              coding, you'll probably find me reading, sketching or overthinking
              an idea.
            </p>

            <a className="hero-contact" href="mailto:mahima98parekh@gmail.com">
              Let’s connect <span aria-hidden="true">↗</span>
            </a>
          </div>

          <NetworkSphere />
        </section>

        {/* <section
          className="about-section"
          id="about"
          aria-labelledby="about-heading"
        >
          <div className="about-copy">
            <h2 id="about-heading">about me</h2>

            <p>
              I studied computer science and have a background in mathematics. I
              enjoy experimenting with computer vision and building things that
              make me curious.
            </p>

            <p>
              When I'm not coding, you'll probably find me reading, sketching,
              or overthinking something.
            </p>
          </div>

          <img
            className="hero-portrait"
            src={portrait}
            alt="Portrait of Mahima Parekh"
            width={1254}
            height={1254}
          />
        </section> */}
      </main>
    </>
  );
}
