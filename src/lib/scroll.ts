import type Lenis from 'lenis'

let instance: Lenis | null = null

export function setLenis(next: Lenis | null) {
  instance = next
}

export function stopScroll() {
  instance?.stop()
  document.documentElement.classList.add('is-locked')
}

export function startScroll() {
  instance?.start()
  document.documentElement.classList.remove('is-locked')
}

export function scrollToTop(immediate = true) {
  if (instance) {
    instance.scrollTo(0, { immediate })
    return
  }
  window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
}

export function scrollToElement(target: string | HTMLElement) {
  if (instance) {
    instance.scrollTo(target, { offset: -76 })
    return
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
