'use client'
import { useEffect, useState } from 'react'

/** Reflet lumineux sur les cartes `.spotlight` + barre de progression de lecture. */
export default function Spotlight() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.('.spotlight') as HTMLElement | null
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    let raf = 0
    const scroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? window.scrollY / max : 0)
      })
    }
    document.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', scroll, { passive: true })
    scroll()
    return () => {
      document.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', scroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div
        className="h-full origin-left bg-gradient-to-r from-navy-bright via-white/80 to-crimson-bright"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
