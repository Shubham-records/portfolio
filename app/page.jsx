import Hero from '@/components/Hero';
import Project from '@/components/Project';
import { apps, email, experience, links, projects, skills } from './content';

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <nav className="nav wrap" aria-label="Main">
        <div>
          <a href="#work">Work</a>
          <a href="#apps">Odoo apps</a>
          <a href="#experience">Experience</a>
        </div>
        <a href="#contact">Contact</a>
      </nav>

      <main id="main">
        <Hero />

        <section id="work" className="wrap section">
          <h2>Work</h2>
          <div className="projects">
            {projects.map((project) => (
              <Project key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section id="apps" className="wrap section split">
          <h2>Odoo apps</h2>
          <ul className="rows">
            {apps.map(({ name, text, href }) => (
              <li key={name}>
                <h3>
                  <a className="link" href={href} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="wrap section split">
          <h2>Experience</h2>
          <ul className="rows">
            {experience.map(({ period, title, points }) => (
              <li key={title}>
                <p className="muted">{period}</p>
                <div>
                  <h3>{title}</h3>
                  {points.map((point) => (
                    <p key={point}>{point}</p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="wrap section split">
          <h2>Skills</h2>
          <dl className="rows">
            {skills.map(({ group, items }) => (
              <div key={group}>
                <dt className="muted">{group}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contact" className="wrap contact">
        <h2>Say hello</h2>
        <a className="email" href={`mailto:${email}`}>
          {email}
        </a>
        <div className="contact-links">
          {links.map(({ label, href }) => (
            <a key={label} className="link" href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
          <span className="muted">Bhubaneswar, India</span>
        </div>
      </footer>
    </>
  );
}
