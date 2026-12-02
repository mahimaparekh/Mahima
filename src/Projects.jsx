import { useEffect, useRef } from "react";
import "./Projects.css";
import FeaturedProjects from "./FeaturedProjects";

const projects = [
  {
    title: "Classical ML Multi-Object Tracker",
    summary:
      "Developed a traditional ML-based pipeline using Random Forest and SIFT features for re-identification for multi-object tracking in drone footage. On VisDrone, our tracker increased MOTA from 17.28 to 29.30.",
    tags: ["OpenCV", "Random Forest", "SIFT"],
    github: "https://github.com/mahimaparekh/ML_2026_5_Epochalypse",
  },
  {
    title: "Deep Learning Tracker for Small Objects",
    summary:
      "Designed a deep learning pipeline combining SAHI tiling strategy and YOLO11 with a Siamese Re-ID Network to detect and track small objects in UAV footage.",
    tags: ["YOLO11", "SAHI", "BoT-SORT"],
    github: "https://github.com/mahimaparekh/CV_2026_7_TheConvolutioners",
  },
  {
    title: "Fluorescence Microscopy Image Denoising",
    summary:
      "Self-supervised deep learning pipeline using UNet and Noise2Noise to denoise calcium imaging videos as part of the AI4Life Calcium Imaging Denoising Challenge 2025.",
    tags: ["PyTorch", "U-Net", "Noise2Noise"],
    github: "https://github.com/Aagam41/DL_2026_FMIDenoising",
  },
  {
    title: "Document Intelligence with LayoutLMv3 and RoBERTa",
    summary:
      "A Comprehensive Analysis where LayoutLMv3 and RoBERTa were fine-tuned and compared on the DocILE dataset for document classification and key information extraction.",
    tags: ["LayoutLMv3", "RoBERTa", "LoRA"],
    github:
      "https://github.com/mahimaparekh/Document-AI-LayoutLMv3-vs-RoBERTa-on-DocILE",
  },
  {
    title: "Planetary Exploration Rover",
    summary:
      "Designed a reactive-deliberative Mars rover agent simulation that combines reflex-based battery monitoring with A* search for optimal route planning evaluated on multiple heuristics.",
    tags: ["A* Search", "Heuristics", "Agent Modelling"],
    github: "",
  },
];

export default function Projects() {
  const gridRef = useRef(null);

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const cards = gridRef.current.querySelectorAll(".project-card");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("project-card--pending");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );

    cards.forEach((card, index) => {
      card.style.setProperty("--project-delay", `${index * 100}ms`);
      card.classList.add("project-card--pending");
      observer.observe(card);
    });

    return () => {
      observer.disconnect();
      cards.forEach((card) => {
        card.classList.remove("project-card--pending");
        card.style.removeProperty("--project-delay");
      });
    };
  }, []);

  return (
    <section
      className="projects-section"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <h2 id="projects-heading">projects</h2>

      <FeaturedProjects />

      <div className="projects-grid" ref={gridRef}>
        {projects.map(({ title, status, summary, tags, github }) => (
          <article className="project-card" key={title}>
            <div className="project-card-top">
              <h3>{title}</h3>

              {github && (
                <a
                  className="project-github"
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${title} on GitHub`}
                >
                  <i className="fa-brands fa-github" aria-hidden="true" />
                </a>
              )}
            </div>

            {status && <p className="project-status">{status}</p>}
            <p className="project-summary">{summary}</p>

            <ul className="project-tags" aria-label="Technologies">
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
