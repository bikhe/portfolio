import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { startScroll, stopScroll } from '../lib/scroll'

const KEY = 'bikhe:boot'
const LINES = [
  'bikhe@portfolio:~$ ./boot',
  '[ ok ] loading kernel modules',
  '[ ok ] mounting /dev/portfolio',
  '[ ok ] starting ascii renderer',
  '[ ok ] ready in 0.42s',
]

export function BootOverlay() {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem(KEY) !== '1'
  })
  const [count, setCount] = useState(0)

  const finish = useCallback(() => {
    sessionStorage.setItem(KEY, '1')
    startScroll()
    setVisible(false)
  }, [])

  useEffect(() => {
    if (!visible) return
    stopScroll()

    const tick = window.setInterval(() => {
      setCount((value) => (value >= LINES.length ? value : value + 1))
    }, 240)
    const done = window.setTimeout(finish, 1700)

    const onKey = () => finish()
    window.addEventListener('keydown', onKey)

    return () => {
      window.clearInterval(tick)
      window.clearTimeout(done)
      window.removeEventListener('keydown', onKey)
      startScroll()
    }
  }, [visible, finish])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="boot"
          onClick={finish}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="presentation"
        >
          <div className="boot-inner">
            <div className="boot-top">
              <span>bikhe://boot</span>
              <span>{reduced ? 'static' : 'tty1'}</span>
            </div>
            <div className="boot-lines">
              {LINES.map((line, index) => (
                <div
                  key={line}
                  className={`boot-line ${index <= count ? 'is-on' : ''}`}
                  style={{ transitionDelay: `${index * 40}ms` }}
                >
                  {line}
                  {index === count && <span className="boot-caret" />}
                </div>
              ))}
            </div>
            <div className="boot-hint">нажми, чтобы пропустить</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
