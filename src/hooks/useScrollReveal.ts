import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Reveals elements tagged with `.reveal-up` as they scroll into view.
 * Adds `.js-reveal` to <html> so the hidden state only applies when JS runs
 * (no-JS / crawler fallback keeps everything visible). Re-scans on route change.
 */
export function useScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('js-reveal')

    const els = Array.from(
      document.querySelectorAll<HTMLElement>('.reveal-up:not(.is-visible)'),
    )

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
}
