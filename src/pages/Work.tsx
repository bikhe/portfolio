import { Link, useParams } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { getProject, projects } from '../data/projects'
import { NotFound } from './NotFound'

export function Work() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined

  if (!project) return <NotFound />

  const index = projects.findIndex((item) => item.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="work">
      <div className="shell">
        <Link to="/#work" className="back-link">
          ← все проекты
        </Link>

        <header className="work-hero">
          <div className="work-topline">
            <span>
              {project.index} <span className="dim">/</span> {project.year}
            </span>
            {project.status && <span className="work-status">{project.status}</span>}
          </div>

          <h1 className="work-title">{project.title}</h1>
          <p className="work-sub">{project.subtitle}</p>
          <p className="work-summary">{project.summary}</p>

          <dl className="work-facts">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="chips">
            {project.stack.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className="work-links">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </header>

        <div className="work-sections">
          {project.sections.map((section) => (
            <Reveal key={section.heading} className="work-section">
              <h2>{section.heading}</h2>
              <div>
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Link to={`/work/${next.slug}`} className="next-project">
          <span className="next-label">следующий</span>
          <span className="next-title">{next.title}</span>
          <span className="next-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </article>
  )
}
