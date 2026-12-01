import { education, personalInfo } from "../data/portfolioData";
import { useTypewriter } from "../hooks/useTypewriter";
import {
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from "./Icons";

export default function Hero() {
  const typedText = useTypewriter(personalInfo.typingTitles);

  return (
    <section id="home" className="hero">
      <div className="hero__glow hero__glow--blue" aria-hidden="true" />
      <div className="hero__glow hero__glow--purple" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="status-dot" aria-hidden="true" />
            <span>Open to Internships &amp; Learning Opportunities</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <p className="hero__typing" aria-live="polite">
            <span className="hero__prompt">&gt;_</span>{" "}
            <span>{typedText}</span>
            <span className="hero__cursor" aria-hidden="true" />
          </p>

          <p className="hero__subtitle">
            {personalInfo.role} pursuing {education.degree} in {education.branch} at{" "}
            {education.college} ({education.currentYear}, Class of {education.graduationYear}).
          </p>

          <div className="hero__ctas">
            <a href={`mailto:${personalInfo.email}`} className="btn btn--primary btn--glow">
              <MailIcon size={18} />
              <span>Email Me</span>
            </a>

            <a href="#projects" className="btn btn--secondary">
              <span>View Projects</span>
            </a>

            {personalInfo.resumeUrl && (
              <a
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFileName}
                className="btn btn--outline"
              >
                <DownloadIcon size={18} />
                <span>Download Resume</span>
              </a>
            )}
          </div>

          <div className="hero__socials">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="GitHub Profile"
            >
              <GitHubIcon size={18} />
              <span>GitHub</span>
            </a>

            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon size={18} />
              <span>LinkedIn</span>
            </a>

            <span className="hero__location">
              <MapPinIcon size={16} />
              <span>{personalInfo.location}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
