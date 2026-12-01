import { useState } from "react";
import { personalInfo } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";

export default function Contact() {
  const [ref, isVisible] = useScrollReveal();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const handleComposeEmail = (e) => {
    e.preventDefault();
    const mailSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim() || "Visitor"}`;
    const mailBody = [
      senderName.trim() ? `From: ${senderName.trim()}` : "",
      "",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    const params = new URLSearchParams({
      subject: mailSubject,
      body: mailBody,
    });
    window.location.href = `mailto:${personalInfo.email}?${params.toString()}`;
  };

  return (
    <section id="contact" className="section section--alt">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "reveal--visible" : ""}`}
      >
        <div className="section__header">
          <span className="section__tag">Contact</span>
          <h2 className="section__title">Get in Touch</h2>
          <p className="section__subtitle">
            Reach out for internship opportunities, placement inquiries, or collaboration.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__details">
            <div className="glass-card contact-item">
              <span className="contact-item__icon" aria-hidden="true">
                <MailIcon size={20} />
              </span>
              <div className="contact-item__content">
                <span className="contact-item__label">Email</span>
                <a href={`mailto:${personalInfo.email}`} className="contact-item__value">
                  {personalInfo.email}
                </a>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>

            <div className="glass-card contact-item">
              <span className="contact-item__icon" aria-hidden="true">
                <PhoneIcon size={20} />
              </span>
              <div className="contact-item__content">
                <span className="contact-item__label">Phone</span>
                <a href={personalInfo.phoneHref} className="contact-item__value">
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            <div className="glass-card contact-item">
              <span className="contact-item__icon" aria-hidden="true">
                <MapPinIcon size={20} />
              </span>
              <div className="contact-item__content">
                <span className="contact-item__label">Location</span>
                <span className="contact-item__value">{personalInfo.location}</span>
              </div>
            </div>

            <div className="contact__social-row">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary contact__social-btn"
              >
                <GitHubIcon size={18} />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary contact__social-btn"
              >
                <LinkedInIcon size={18} />
                <span>LinkedIn</span>
              </a>
              {personalInfo.resumeUrl && (
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="btn btn--outline contact__social-btn"
                >
                  <DownloadIcon size={18} />
                  <span>Resume</span>
                </a>
              )}
            </div>
          </div>

          <form className="glass-card contact-form" onSubmit={handleComposeEmail}>
            <h3 className="contact-form__title">Send an Email</h3>

            <label className="form-field">
              <span>Your Name</span>
              <input
                type="text"
                placeholder="Recruiter or Hiring Manager"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
              />
            </label>

            <label className="form-field">
              <span>Subject</span>
              <input
                type="text"
                placeholder="Internship / Placement Opportunity"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </label>

            <label className="form-field">
              <span>Message</span>
              <textarea
                rows="4"
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </label>

            <div className="contact-form__actions">
              <button type="submit" className="btn btn--primary btn--glow">
                <MailIcon size={18} />
                <span>Open in Email Client</span>
              </button>
              <a href={`mailto:${personalInfo.email}`} className="btn btn--secondary">
                Direct Email Link
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
