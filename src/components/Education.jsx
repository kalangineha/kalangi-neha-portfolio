import { education } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { GraduationCapIcon } from "./Icons";

export default function Education() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="education" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "reveal--visible" : ""}`}
      >
        <div className="section__header">
          <span className="section__tag">Education</span>
          <h2 className="section__title">Academic Background</h2>
        </div>

        <article className="glass-card education-card">
          <div className="education-card__icon" aria-hidden="true">
            <GraduationCapIcon size={26} />
          </div>

          <div className="education-card__main">
            <div className="education-card__top">
              <div>
                <h3 className="education-card__degree">
                  {education.degree} in {education.branch}
                </h3>
                <p className="education-card__college">{education.college}</p>
              </div>
              <span className="pill-badge">Class of {education.graduationYear}</span>
            </div>

            <div className="education-card__stats">
              <div className="edu-stat">
                <span className="edu-stat__label">Current Year</span>
                <span className="edu-stat__value">{education.currentYear}</span>
              </div>
              <div className="edu-stat">
                <span className="edu-stat__label">Graduation Year</span>
                <span className="edu-stat__value">{education.graduationYear}</span>
              </div>
              <div className="edu-stat">
                <span className="edu-stat__label">CGPA</span>
                <span className="edu-stat__value edu-stat__value--accent">
                  {education.cgpa}
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
