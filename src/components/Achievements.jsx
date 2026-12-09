import { achievements } from "../data/content";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="section"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Achievements</p>
          <h2 id="achievements-heading">Competitions and community.</h2>
          <p className="section-lead">
            Rankings are shown with the number of participants.
          </p>
        </div>
        <ul className="achievement-grid">
          {achievements.map((item) => (
            <li key={item.title} className="card">
              <p className="eyebrow">{item.kind}</p>
              <h3>{item.title}</h3>
              <p className="achievement-result">{item.result}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
