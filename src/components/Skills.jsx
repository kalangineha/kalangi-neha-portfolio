import { skills } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { SkillBadge } from "./Icons";

export default function Skills() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section section--alt">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "reveal--visible" : ""}`}
      >
        <div className="section__header">
          <span className="section__tag">Skills</span>
          <h2 className="section__title">Technical Stack</h2>
          <p className="section__subtitle">
            Core programming languages and web technologies I work with.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((skill, idx) => (
            <article
              key={skill.id}
              className="glass-card skill-card"
              style={{ "--stagger-delay": `${idx * 65}ms` }}
            >
              <SkillBadge id={skill.id} />
              <div className="skill-card__info">
                <h3 className="skill-card__name">{skill.name}</h3>
                <p className="skill-card__category">{skill.category}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
