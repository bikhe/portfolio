import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AsciiOrb } from '../components/AsciiOrb'
import { Magnetic } from '../components/Magnetic'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { projects } from '../data/projects'
import { about, achievements, marquee, profile, stack, timeline } from '../data/site'

export function Home() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('bikhe.i676@gmail.com')
    } catch {
      window.prompt('Скопируй email:', 'bikhe.i676@gmail.com')
    }
    setCopied(true)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  const telegram = profile.contacts[0]

  return (
    <div className="home">
      <section className="hero">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <Reveal>
              <span className="hero-eyebrow">
                ~/bikhe <span className="dim">/ backend</span>
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="hero-title">{profile.name}</h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="hero-role">
                {profile.role} <span className="dim">· Python / FastAPI / Django</span>
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="hero-headline">{profile.headline}</p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="hero-intro">{profile.intro}</p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="hero-actions">
                <Link to="/#work" className="btn btn-primary">
                  <Magnetic>
                    смотреть кейсы <span aria-hidden="true">↓</span>
                  </Magnetic>
                </Link>
                <a
                  href={telegram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <Magnetic>
                    написать в telegram <span aria-hidden="true">↗</span>
                  </Magnetic>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <ul className="hero-meta">
                <li>{profile.location}</li>
                <li>{profile.education}</li>
                <li className="is-status">
                  <i aria-hidden="true" /> {profile.status}
                </li>
              </ul>
            </Reveal>
          </div>

          <AsciiOrb />
        </div>
      </section>

      <section id="work" className="section">
        <div className="shell">
          <SectionHead index="01" title="Избранные проекты" note="три штуки, за которые не стыдно" />

          <div className="project-list">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.06}>
                <Link className="project-card" to={`/work/${project.slug}`}>
                  <span className="project-index">{project.index}</span>
                  <div className="project-body">
                    <div className="project-top">
                      <h3 className="project-title">{project.title}</h3>
                      <span className="project-year">{project.year}</span>
                    </div>
                    <p className="project-sub">{project.subtitle}</p>
                    <p className="project-summary">{project.summary}</p>
                    <ul className="chips">
                      {project.stack.slice(0, 5).map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                  <span className="project-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="achievements" className="section">
        <div className="shell">
          <SectionHead index="02" title="Хакатоны и учёба" note="за последний год" />

          <div className="ach-list">
            {achievements.map((item, index) => (
              <Reveal key={item.title + item.year} delay={index * 0.05}>
                <div className="ach-row">
                  <span className="ach-year">{item.year}</span>
                  <span className="ach-title">{item.title}</span>
                  <span className="ach-result">{item.result}</span>
                  <span className="ach-detail">{item.detail}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="stack" className="section">
        <div className="shell">
          <SectionHead index="03" title="Стек" note="без процентов и самооценки" />
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
                {marquee.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="shell">
          <div className="stack-grid">
            {stack.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.05} className="stack-group">
                <div className="stack-head">
                  <h3>{group.title}</h3>
                  <span>{group.note}</span>
                </div>
                <ul className="stack-items">
                  {group.items.map((item) =>
                    item.project ? (
                      <li key={item.name}>
                        <Link to={`/work/${item.project}`} title="Где применял">
                          {item.name}
                        </Link>
                      </li>
                    ) : (
                      <li key={item.name}>
                        <span>{item.name}</span>
                      </li>
                    ),
                  )}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="timeline" className="section">
        <div className="shell">
          <SectionHead index="04" title="Как это собиралось" note="хронология" />

          <ol className="timeline">
            {timeline.map((item, index) => (
              <Reveal key={item.period} delay={index * 0.05}>
                <li className="timeline-item">
                  <span className="timeline-period">{item.period}</span>
                  <div className="timeline-body">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="section">
        <div className="shell">
          <SectionHead index="05" title="О себе" note="коротко" />

          <div className="about-grid">
            <Reveal className="about-text">
              {about.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
              <p className="about-aside-link">
                <Link to="/archive">весь код и остальные проекты → архив</Link>
              </p>
            </Reveal>

            <Reveal delay={0.1} className="about-facts">
              <dl>
                <div>
                  <dt>учусь</dt>
                  <dd>НГИЭУ, 2 курс</dd>
                </div>
                <div>
                  <dt>профиль</dt>
                  <dd>Анализ данных и ML</dd>
                </div>
                <div>
                  <dt>сейчас</dt>
                  <dd>backend, Rust, LLM</dd>
                </div>
                <div>
                  <dt>формат</dt>
                  <dd>стажировка / проект</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="shell">
          <Reveal>
            <span className="contact-kicker">связь</span>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="contact-title">
              Есть задача?
              <br />
              Давай обсудим.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="contact-text">
              Открыт к стажировкам на backend и к проектам, где надо собрать систему целиком.
              Быстрее всего — в телеграме.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="contact-links">
              <a
                className="contact-big"
                href={telegram.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Magnetic strength={5}>{telegram.handle} ↗</Magnetic>
              </a>
              <button type="button" className="contact-copy" onClick={copyEmail} aria-live="polite">
                {copied ? 'скопировано' : 'bikhe.i676@gmail.com ⧉'}
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
