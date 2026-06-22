import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  /** e.g. "70+", "5", "2024" — any leading prefix and trailing suffix are preserved. */
  value: string
  duration?: number
}

/**
 * Counts a number up from zero when it first scrolls into view.
 * Preserves non-numeric prefix/suffix ("70+" → counts 0→70, keeps "+").
 * Respects prefers-reduced-motion by jumping straight to the final value.
 */
export default function CountUp({ value, duration = 1700 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)
  const started = useRef(false)

  useEffect(() => {
    const match = value.match(/^(\D*)([\d.]+)(.*)$/)
    if (!match) {
      setDisplay(value)
      return
    }

    const [, prefix, numStr, suffix] = match
    const target = parseFloat(numStr)
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0
    const format = (n: number) =>
      `${prefix}${decimals ? n.toFixed(decimals) : Math.round(n)}${suffix}`

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDisplay(format(target))
      return
    }

    const el = ref.current
    if (!el) {
      setDisplay(format(target))
      return
    }

    setDisplay(format(0))

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true
            const start = performance.now()
            const tick = (now: number) => {
              const p = Math.min((now - start) / duration, 1)
              const eased = 1 - Math.pow(1 - p, 3)
              setDisplay(format(target * eased))
              if (p < 1) requestAnimationFrame(tick)
              else setDisplay(format(target))
            }
            requestAnimationFrame(tick)
            io.disconnect()
          }
        })
      },
      { threshold: 0.4 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [value, duration])

  return <span ref={ref}>{display}</span>
}
