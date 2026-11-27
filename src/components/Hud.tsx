import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'

const formatter = new Intl.DateTimeFormat('ru-RU', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  timeZone: 'Europe/Moscow',
})

export function Hud() {
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  const [time, setTime] = useState(() => formatter.format(new Date()))

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatter.format(new Date())), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <header className="hud">
      <motion.div className="hud-progress" style={{ scaleX: progress }} />
      <div className="hud-row">
        <Link to="/" className="hud-logo" aria-label="На главную">
          ~/bikhe<span className="hud-caret">_</span>
        </Link>

        <nav className="hud-nav" aria-label="Основная навигация">
          <Link to="/#work">работы</Link>
          <Link
            to="/archive"
            aria-current={pathname === '/archive' ? 'page' : undefined}
            className={pathname === '/archive' ? 'is-active' : ''}
          >
            архив
          </Link>
          <Link to="/#about">о себе</Link>
          <Link to="/#contact">контакт</Link>
        </nav>

        <div className="hud-meta">
          <span className="hud-online">
            <i aria-hidden="true" />
            online
          </span>
          <time>{time}</time>
          <span className="hud-tz">msk</span>
        </div>
      </div>
    </header>
  )
}
