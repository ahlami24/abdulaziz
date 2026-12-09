import { profile } from "../data/content";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Adama Science and Technology University</p>
          <h1 id="hero-heading">{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-intro">“{profile.introduction}”</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View Projects
            </a>
            <a className="button button-ghost" href="#contact">
              Contact Me
            </a>
          </div>
          <ul className="social-list">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GithubIcon />
                GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon />
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
       <aside className="portrait-stage" aria-label="Profile photo">
  <div className="portrait-orbit">
    <div className="portrait-frame">
      <div className="portrait-placeholder">
        <span>AA</span>
        <small>PHOTO COMING SOON</small>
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
