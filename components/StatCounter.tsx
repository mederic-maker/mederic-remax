'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Compteur animé : monte de 0 jusqu'à `value` quand il devient visible.
 * `prefix`/`suffix` pour les symboles (+, %, #…).
 */
export default function StatCounter({
  value,
  prefix = '',
  suffix = '',
  duration = 1600,
}: {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || started.current) return
        started.current = true
        observer.disconnect()

        if (reduced) {
          setDisplay(value)
          return
        }

        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1)
          // easeOutExpo
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
          setDisplay(Math.round(eased * value))
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, duration])

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
