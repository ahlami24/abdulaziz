import { Mail } from "lucide-react";
import { profile } from "../data/content";
import { GithubIcon, LinkedinIcon, TelegramIcon } from "./Icons";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
    icon: <Mail size={18} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    label: "GitHub",
    value: "github.com/ahlami24",
    href: profile.github,
    external: true,
    icon: <GithubIcon />,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/abdulaziz-dev1",
    href: profile.linkedin,
    external: true,
    icon: <LinkedinIcon />,
  },
  {
    label: "Telegram",
    value: "t.me/Fidaka1000",
    href: profile.telegram,
    external: true,
    icon: <TelegramIcon />,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-heading">Get in touch.</h2>
          <p className="section-lead">
            Email is the direct way to reach me. GitHub, LinkedIn, and Telegram
            are below.
          </p>
        </div>
        <ul className="contact-grid">
          {links.map((link) => (
            <li key={link.label}>
              <a
                className="contact-card"
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                <span className="contact-icon">{link.icon}</span>
                <span>
                  <span className="contact-label">{link.label}</span>
                  <span className="contact-value">{link.value}</span>
                </span>
                {link.external && (
                  <span className="sr-only"> (opens in a new tab)</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
