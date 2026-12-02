import { useState } from "react";
import "./FeaturedProjects.css";

const featuredProjects = [
  {
    title: "CloudShift",
    description:
      "An autonomous scheduler for workload-aware VM live migration in an OpenStack cluster.",
    image: "cloudshift.jpeg",
    github: "https://github.com/mahimaparekh/CloudShift",
  },
  {
    title: "Whole-Heart Segmentation",
    description:
      "My master’s thesis tests whether anatomy and boundary supervision help nnU-Net outline seven heart structures in 3D CT and MRI scans.",
    image: "whole-heart.webp",
    github: "https://github.com/mahimaparekh/whole-heart-segmentation",
  },
];

export default function FeaturedProjects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = featuredProjects[activeIndex];
  const imageUrl = `${import.meta.env.BASE_URL}projects/${project.image}`;

  function showProject(direction) {
    setActiveIndex(
      (index) =>
        (index + direction + featuredProjects.length) % featuredProjects.length,
    );
  }

  return (
    <section className="featured-projects" aria-label="Featured projects">
      <div className="featured-slide" aria-live="polite">
        <img className="featured-image" src={imageUrl} alt="" />

        <div className="featured-caption">
          <h3>{project.title}</h3>
          <p>{project.description}</p>

          {project.github && (
            <a
              className="featured-github"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub (opens in a new tab)`}
            >
              <i className="fa-brands fa-github" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <button
        className="featured-arrow featured-arrow--previous"
        type="button"
        onClick={() => showProject(-1)}
        aria-label="Previous featured project"
      >
        <span aria-hidden="true">‹</span>
      </button>

      <button
        className="featured-arrow featured-arrow--next"
        type="button"
        onClick={() => showProject(1)}
        aria-label="Next featured project"
      >
        <span aria-hidden="true">›</span>
      </button>
    </section>
  );
}
