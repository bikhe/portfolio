import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import archive from '../data/archive.json'
import { useMediaQuery } from '../lib/useMediaQuery'

type Repo = {
  name: string
  description: string
  language: string
  stars: number
  updated: string
  url: string
}

const repos = archive as Repo[]
const WIP = new Set(['solana-assistant'])

const formatDate = (iso: string) => {
  const date = new Date(iso)
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}`
}

const meta = (repo: Repo) => [
  repo.language || '—',
  repo.stars > 0 ? `★ ${repo.stars}` : '—',
  formatDate(repo.updated),
]

export function Archive() {
  const [filter, setFilter] = useState('все')
  const reduced = useReducedMotion()
  const wide = useMediaQuery('(min-width: 900px) and (pointer: fine)')
  const pinned = wide && !reduced

  const languages = useMemo(
    () => ['все', ...Array.from(new Set(repos.map((repo) => repo.language).filter(Boolean)))],
    [],
  )

  const filtered = filter === 'все' ? repos : repos.filter((repo) => repo.language === filter)

  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    if (!pinned) return

    const track = trackRef.current
    if (!track) return

    const measure = () => {
      setDistance(Math.max(0, track.scrollWidth + 24 - window.innerWidth))
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    window.addEventListener('resize', measure)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [pinned, filtered])

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  const header = (
    <header className="page-head">
      <span className="page-kicker">~/archive</span>
      <h1 className="page-title">Архив</h1>
      <p className="page-lead">
        Все публичные репозитории, включая хакатоны и незаконченные эксперименты. Список
        обновляется раз в сутки.
      </p>
    </header>
  )

  const controls = (
    <div className="archive-controls">
      <div className="filters" role="group" aria-label="Фильтр по языку">
        {languages.map((language) => (
          <button
            key={language}
            type="button"
            className={`filter ${filter === language ? 'is-active' : ''}`}
            onClick={() => setFilter(language)}
          >
            {language}
          </button>
        ))}
      </div>
      {pinned && (
        <span className="archive-hint">
          скролль вниз <span aria-hidden="true">→</span> карточки едут вбок
        </span>
      )}
    </div>
  )

  if (pinned) {
    return (
      <div className="archive">
        <div className="shell">
          {header}
          {controls}
        </div>

        <div
          className="arc-pin"
          ref={pinRef}
          style={{ '--distance': `${distance}px` } as CSSProperties}
        >
          <div className="arc-sticky">
            <div className="arc-bar">
              <span>~/archive</span>
              <span>
                {filtered.length} репозиториев · {filter === 'все' ? 'все языки' : filter}
              </span>
            </div>

            <motion.div className="arc-track" ref={trackRef} style={{ x }}>
              {filtered.map((repo, index) => (
                <a
                  key={repo.name}
                  className="arc-card"
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="arc-top">
                    <span className="arc-kicker">repo {String(index + 1).padStart(2, '0')}</span>
                    <span className="arc-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                  <span className="arc-name">
                    {repo.name}
                    {WIP.has(repo.name) && <em className="repo-wip">wip</em>}
                  </span>
                  <span className="arc-desc">{repo.description || 'без описания'}</span>
                  <span className="arc-meta">
                    {meta(repo).map((value, metaIndex) => (
                      <span key={`${repo.name}-${metaIndex}`}>{value}</span>
                    ))}
                  </span>
                </a>
              ))}
            </motion.div>

            <motion.div className="arc-progress" style={{ scaleX: scrollYProgress }} />
          </div>
        </div>

        <div className="shell">
          <p className="archive-note">
            {filtered.length} из {repos.length} · форки не показываются
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="archive">
      <div className="shell">
        {header}
        {controls}

        <motion.ul layout className="repo-list" transition={{ duration: 0.3 }}>
          <AnimatePresence initial={false}>
            {filtered.map((repo) => (
              <motion.li
                layout
                key={repo.name}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  className="repo-row"
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="repo-name">
                    {repo.name}
                    {WIP.has(repo.name) && <em className="repo-wip">wip</em>}
                  </span>
                  <span className="repo-desc">{repo.description || '—'}</span>
                  <span className="repo-lang">{repo.language || '—'}</span>
                  <span className="repo-stars">{repo.stars > 0 ? `★ ${repo.stars}` : '—'}</span>
                  <span className="repo-date">{formatDate(repo.updated)}</span>
                  <span className="repo-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="archive-note">
          {filtered.length} из {repos.length} · форки не показываются
        </p>
      </div>
    </div>
  )
}
