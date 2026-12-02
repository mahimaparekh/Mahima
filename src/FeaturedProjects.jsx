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
      "Exploring how anatomical knowledge and boundary-aware learning can improve the segmentation of seven cardiac structures in 3D CT and MRI scans using nnU-Net.",
    image: "heart.png",
    github: "https://github.com/mahimaparekh/whole-heart-segmentation",
  },
];

export default function FeaturedProjects() {
  const [activeIndex, setActiveIndex] = useState(0);

  function showProject(direction) {
    setActiveIndex(
      (index) =>
        (index + direction + featuredProjects.length) % featuredProjects.length,
    );
  }

  return (
    <section className="featured-projects" aria-label="Featured projects">
      <div className="featured-viewport">
        <div
          className="featured-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {featuredProjects.map((project, index) => {
            const isActive = index === activeIndex;

            return (
              <article
                className="featured-slide"
                key={project.title}
                aria-hidden={!isActive}
              >
                <img
                  className="featured-image"
                  src={`${import.meta.env.BASE_URL}projects/${project.image}`}
                  alt=""
                />

                <div className="featured-caption">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  {project.github && (
                    <a
                      className="featured-github"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isActive ? 0 : -1}
                      aria-label={`${project.title} on GitHub (opens in a new tab)`}
                    >
                      <i className="fa-brands fa-github" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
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
      </div>

      <span className="featured-announcement" aria-live="polite">
        {featuredProjects[activeIndex].title}, {activeIndex + 1} of{" "}
        {featuredProjects.length}
      </span>
    </section>
  );
}
