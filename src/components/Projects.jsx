import { personalInfo, projects } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { ExternalLinkIcon, FolderCodeIcon, GitHubIcon } from "./Icons";

export default function Projects() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="projects" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "reveal--visible" : ""}`}
      >
        <div className="section__header">
          <span className="section__tag">Projects</span>
          <h2 className="section__title">Featured Work</h2>
          <p className="section__subtitle">
            Dedicated showcase ready to highlight software projects as they are published.
          </p>
        </div>

        {projects.length > 0 ? (
          <div className="projects__grid">
            {projects.map((project) => (
              <article key={project.id} className="glass-card project-card">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                {project.techStack?.length > 0 && (
                  <div className="project-card__tags">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="project-card__links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--sm btn--secondary"
                    >
                      <GitHubIcon size={16} />
                      <span>Source</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--sm btn--primary"
                    >
                      <ExternalLinkIcon size={15} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="glass-card projects-empty">
            <div className="projects-empty__icon" aria-hidden="true">
              <FolderCodeIcon size={28} />
            </div>
            <h3 className="projects-empty__title">Projects Showcase Ready</h3>
            <p className="projects-empty__text">
              I am actively building my development portfolio while pursuing my B.Tech in
              CSE (CIC) at VVITU. Featured projects and live demos will appear here as
              they are completed.
            </p>
            <div className="projects-empty__actions">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--glow"
              >
                <GitHubIcon size={18} />
                <span>Explore GitHub Profile</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
