import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Graceful image loading: every <img> fades in once it loads, shows a soft
 * skeleton placeholder while pending, and reveals a tidy fallback if it fails.
 * Runs on each route change to catch newly-mounted images.
 */
export function useImageLoad() {
  const { pathname } = useLocation()

  useEffect(() => {
    const imgs = document.querySelectorAll<HTMLImageElement>('img:not([data-img])')

    imgs.forEach((img) => {
      img.setAttribute('data-img', '')
      img.decoding = 'async'
      const parent = img.parentElement

      const settle = (ok: boolean) => {
        img.classList.remove('img-loading')
        parent?.removeAttribute('data-img-skeleton')
        if (ok) img.classList.add('img-loaded')
        else parent?.setAttribute('data-img-failed', '')
      }

      // Already finished (cached) — leave as-is, no fade needed.
      if (img.complete) {
        if (img.naturalWidth === 0) settle(false)
        return
      }

      img.classList.add('img-loading')
      parent?.setAttribute('data-img-skeleton', '')
      img.addEventListener('load', () => settle(true), { once: true })
      img.addEventListener('error', () => settle(false), { once: true })
    })
  }, [pathname])
}
