'use client'
import { useEffect, useRef, useState } from 'react'

export type NumberFormat = 'money-compact' | 'money' | 'int' | 'decimal1' | 'compact'

export function formatNumber(n: number, format: NumberFormat): string {
  switch (format) {
    case 'money-compact': {
      if (n >= 1_000_000) {
        const m = n / 1_000_000
        return `${m.toLocaleString('fr-CA', { maximumFractionDigits: m >= 10 ? 1 : 2 })} M$`
      }
      if (n >= 1_000) return `${Math.round(n / 1_000).toLocaleString('fr-CA')} k$`
      return `${Math.round(n).toLocaleString('fr-CA')} $`
    }
    case 'money':
      return `${Math.round(n).toLocaleString('fr-CA')} $`
    case 'decimal1':
      return n.toLocaleString('fr-CA', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
    case 'compact':
      if (n >= 1_000_000) return `${(n / 1_000_000).toLocaleString('fr-CA', { maximumFractionDigits: 1 })} M`
      if (n >= 1_000) return `${Math.round(n / 1_000).toLocaleString('fr-CA')} k`
      return Math.round(n).toLocaleString('fr-CA')
    default:
      return Math.round(n).toLocaleString('fr-CA')
  }
}

/** Nombre qui « compte » de 0 jusqu'à sa valeur quand il entre à l'écran. */
export default function BigNumber({
  value,
  format = 'int',
  prefix = '',
  suffix = '',
  duration = 1800,
}: {
  value: number
  format?: NumberFormat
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
        if (reduced) return setDisplay(value)
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1)
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
          setDisplay(eased * value)
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatNumber(display, format)}
      {suffix}
    </span>
  )
}
