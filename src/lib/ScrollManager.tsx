import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToElement, scrollToTop } from './scroll'

const OFFSET = 76

/**
 * After a route change the target section may mount later (AnimatePresence
 * waits for the outgoing page) and the layout settles a few frames after that.
 * Scrolling too early measures the wrong position, so we wait for the element,
 * give the layout a moment, and then verify the result once.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    let cancelled = false
    let attempts = 0
    let userMoved = false
    let target: HTMLElement | null = null
    const timers = new Set<number>()

    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id)
        fn()
      }, ms)
      timers.add(id)
    }

    const onUserScroll = () => {
      userMoved = true
    }
    window.addEventListener('wheel', onUserScroll, { passive: true })
    window.addEventListener('touchstart', onUserScroll, { passive: true })
    window.addEventListener('keydown', onUserScroll)

    const align = () => {
      if (cancelled || userMoved || !target) return
      scrollToElement(target)

      // one correction after the smooth scroll settles
      later(() => {
        if (cancelled || userMoved || !target) return
        const top = target.getBoundingClientRect().top
        if (Math.abs(top - OFFSET) > 40) scrollToElement(target)
      }, 1300)
    }

    const run = () => {
      if (cancelled) return

      if (!hash) {
        scrollToTop(true)
        return
      }

      const el = document.querySelector<HTMLElement>(hash)
      if (el) {
        target = el
        // same-page anchor: scroll right away, cross-page: let the page settle
        later(align, 260)
        return
      }

      attempts += 1
      if (attempts < 40) {
        later(run, 40)
        return
      }

      scrollToTop(true)
    }

    const existing = hash ? document.querySelector<HTMLElement>(hash) : null
    if (existing) {
      target = existing
      align()
    } else {
      later(run, 30)
    }

    return () => {
      cancelled = true
      timers.forEach((id) => window.clearTimeout(id))
      timers.clear()
      window.removeEventListener('wheel', onUserScroll)
      window.removeEventListener('touchstart', onUserScroll)
      window.removeEventListener('keydown', onUserScroll)
    }
  }, [pathname, hash])

  return null
}
