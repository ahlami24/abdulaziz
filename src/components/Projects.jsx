import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/content";

function ProjectMark({ number }) {
  return (
    <div className={`project-mark mark-${number}`} aria-hidden="true">
      <span>{number}</span>
      <svg viewBox="0 0 120 72" focusable="false">
        {number === "01" && (
          <>
            <rect x="8" y="10" width="104" height="10" />
            <rect x="8" y="30" width="78" height="10" />
            <rect x="8" y="50" width="52" height="10" />
          </>
        )}
        {number === "02" && (
          <>
            <rect x="8" y="8" width="28" height="56" />
            <rect x="46" y="8" width="28" height="56" />
            <rect x="84" y="8" width="28" height="56" />
          </>
        )}
        {number === "03" && (
          <>
            <rect x="8" y="14" width="46" height="44" />
            <rect x="66" y="14" width="46" height="18" />
            <rect x="66" y="40" width="46" height="18" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Projects</p>
          <h2 id="projects-heading">Selected projects.</h2>
          <p className="section-lead">
            A backend API, a full-stack application, and one collaborative university
            system. On that third project I describe my contribution, not the whole
            application.
          </p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <ProjectMark number={project.number} />
              <div className="project-body">
                <div className="project-topline">
                  <p className="project-number">{project.number}</p>
                  {project.collaborative && (
                    <p className="badge">Collaborative project</p>
                  )}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.contribution && (
                  <p className="contribution">
                    <span>Contribution. </span>
                    {project.contribution}
                  </p>
                )}
                <h4>{project.collaborative ? "Contribution highlights" : "Features"}</h4>
                <ul className="feature-list">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <ul className="tag-list" aria-label="Technologies">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <a
                  className="text-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
