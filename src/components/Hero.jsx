import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "../data/content";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Software Engineering · ASTU</p>
          <h1 id="hero-heading">
            Abdulaziz <span>Abdurahman.</span>
          </h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-intro">{profile.introduction}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-ghost" href="#contact">
              Let&apos;s talk <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </div>
          <ul className="social-list">
            <li><a href={profile.github} target="_blank" rel="noreferrer"><GithubIcon /> GitHub <span aria-hidden="true">↗</span></a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn <span aria-hidden="true">↗</span></a></li>
          </ul>
        </div>
        <aside className="portrait-stage" aria-label="Profile photo placeholder">
          <div className="portrait-orbit">
            <div className="portrait-frame">
              <div className="portrait-placeholder">
                <span>AA</span>
                <small>PORTRAIT</small>
              </div>
            </div>
          </div>
          <span className="portrait-dot portrait-dot-one" />
          <span className="portrait-dot portrait-dot-two" />
          <span className="portrait-caption">BACKEND DEVELOPER</span>
        </aside>
      </div>
    </section>
  );
}
