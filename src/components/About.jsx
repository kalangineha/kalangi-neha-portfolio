import { aboutInfo, education, personalInfo } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "reveal--visible" : ""}`}
      >
        <div className="section__header">
          <span className="section__tag">About Me</span>
          <h2 className="section__title">Academic Foundation &amp; Developer Mindset</h2>
        </div>

        <div className="about__grid">
          <div className="glass-card about__story">
            <p className="about__lead">{aboutInfo.summary}</p>
            <p className="about__body">{aboutInfo.focus}</p>
          </div>

          <div className="about__highlights">
            <div className="glass-card highlight-box">
              <span className="highlight-box__label">Academic Standing</span>
              <strong className="highlight-box__value">{education.cgpa} CGPA</strong>
              <span className="highlight-box__meta">
                {education.degree} {education.branch} · {education.college}
              </span>
            </div>

            <div className="glass-card highlight-box">
              <span className="highlight-box__label">Current Year</span>
              <strong className="highlight-box__value">{education.currentYear}</strong>
              <span className="highlight-box__meta">
                Expected Graduation: {education.graduationYear}
              </span>
            </div>

            <div className="glass-card highlight-box">
              <span className="highlight-box__label">Location</span>
              <strong className="highlight-box__value">{personalInfo.location}</strong>
              <span className="highlight-box__meta">Available for internships &amp; placements</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
