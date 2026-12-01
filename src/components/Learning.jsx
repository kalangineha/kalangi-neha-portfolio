import { learningItems } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { BookIcon } from "./Icons";

export default function Learning() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="learning" className="section section--alt">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "reveal--visible" : ""}`}
      >
        <div className="section__header">
          <span className="section__tag">Learning</span>
          <h2 className="section__title">Courses &amp; Continuous Learning</h2>
          <p className="section__subtitle">
            Structured coursework strengthening my software engineering fundamentals.
          </p>
        </div>

        <div className="learning__grid">
          {learningItems.map((item) => (
            <article key={item.id} className="glass-card learning-card">
              <div className="learning-card__head">
                <span className="learning-card__icon" aria-hidden="true">
                  <BookIcon size={20} />
                </span>
                <span className="pill-badge pill-badge--subtle">{item.type}</span>
              </div>
              <h3 className="learning-card__title">{item.title}</h3>
              <p className="learning-card__focus">{item.focus}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
