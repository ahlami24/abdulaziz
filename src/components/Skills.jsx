import { skillGroups } from "../data/content";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2 id="skills-heading">Technologies I use.</h2>
          <p className="section-lead">Grouped by the kind of work they support.</p>
        </div>
        <div className="card-grid">
          {skillGroups.map((group) => (
            <article key={group.title} className="card">
              <h3>{group.title}</h3>
              <ul className="plain-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
