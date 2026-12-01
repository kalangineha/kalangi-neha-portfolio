import { navLinks, personalInfo } from "../data/portfolioData";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="navbar__brand">
            <span className="navbar__logo-mark">KN</span>
            <span className="navbar__brand-text">{personalInfo.name}</span>
          </a>
          <p className="footer__tagline">{personalInfo.role}</p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="footer__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__socials">
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="GitHub Profile"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="LinkedIn Profile"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="icon-btn"
            aria-label="Send Email"
          >
            <MailIcon size={18} />
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          &copy; {currentYear} {personalInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
