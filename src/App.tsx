import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { BootOverlay } from './components/BootOverlay'
import { Footer } from './components/Footer'
import { Hud } from './components/Hud'
import { getProject } from './data/projects'
import { ScrollManager } from './lib/ScrollManager'
import { useLenis } from './lib/useLenis'
import { Archive } from './pages/Archive'
import { Desktop } from './pages/Desktop'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Work } from './pages/Work'

const base = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const DEFAULT_TITLE = 'Иван Бихе — backend-разработчик'

function TitleManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname === '/') {
      document.title = DEFAULT_TITLE
      return
    }

    if (pathname.startsWith('/work/')) {
      const project = getProject(pathname.split('/')[2] ?? '')
      document.title = project ? `${project.title} — ${project.subtitle}` : 'Страница не найдена'
      return
    }

    if (pathname === '/archive') {
      document.title = 'Архив — Иван Бихе'
      return
    }

    if (pathname === '/desktop') {
      document.title = 'Рабочий стол — Иван Бихе'
      return
    }

    document.title = 'Страница не найдена — Иван Бихе'
  }, [pathname])

  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  const reduced = useReducedMotion()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={location.pathname}
        id="main-content"
        tabIndex={-1}
        className="page"
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduced ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<Work />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/desktop" element={<Desktop />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

function App() {
  useLenis()

  return (
    <BrowserRouter basename={base}>
      <a className="skip-link" href="#main-content">
        к содержанию
      </a>
      <BootOverlay />
      <Hud />
      <ScrollManager />
      <TitleManager />
      <AnimatedRoutes />
      <Footer />
    </BrowserRouter>
  )
}

export default App
