import { Code2, Database, FlaskConical, GitBranch, LineChart } from "lucide-react";
import { skillGroups } from "../data/content";

const icons = [Code2, Database, FlaskConical, GitBranch, LineChart];

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">My toolkit</p>
          <h2 id="skills-heading">Tools behind the work.</h2>
          <p className="section-lead">The technologies I use across backend development, databases, testing, and data science.</p>
        </div>
        <div className="card-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index] || Code2;
            return (
              <article key={group.title} className="card">
                <Icon size={25} color="var(--accent)" strokeWidth={1.7} aria-hidden="true" />
                <h3 style={{ marginTop: "1rem" }}>{group.title}</h3>
                <ul className="plain-list">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
