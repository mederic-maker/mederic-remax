'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Bouton « Évaluation gratuite » qui attire l'œil tout seul :
 * halo qui pulse, reflet qui balaie le bouton, et un curseur fantôme
 * qui vient « cliquer » dessus à intervalle régulier.
 * Respecte « réduire les animations » du système.
 */
export default function AttentionCTA({
  onClick,
  className = '',
  compact = false,
  label = 'Évaluation gratuite',
}: {
  onClick: () => void
  className?: string
  compact?: boolean
  label?: string
}) {
  const [cycle, setCycle] = useState(0)
  const [hovered, setHovered] = useState(false)
  const reduce = useRef(false)

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce.current) return
    const first = setTimeout(() => setCycle(1), 1800)
    const id = setInterval(() => setCycle((c) => c + 1), 7000)
    return () => {
      clearTimeout(first)
      clearInterval(id)
    }
  }, [])

  const playing = cycle > 0 && !hovered

  return (
    <span className={`relative inline-flex ${className}`}>
      {/* Halo qui pulse */}
      <span aria-hidden className="pointer-events-none absolute -inset-1.5 rounded-full bg-crimson-bright/40 blur-md animate-cta-glow" />
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-crimson-bright/70 animate-cta-ring" />

      <button
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`relative isolate inline-flex items-center justify-center overflow-hidden rounded-full bg-crimson font-sans font-medium uppercase tracking-widest text-white shadow-[0_10px_40px_rgba(229,48,62,0.45)] transition-all duration-300 hover:-translate-y-px hover:bg-crimson-bright ${
          compact ? 'px-4 py-2 text-[10px]' : 'px-7 py-3 text-[11px]'
        }`}
      >
        {/* Reflet qui balaie */}
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-cta-shine" />
        {/* Onde du « clic » */}
        {playing && (
          <span
            key={`r${cycle}`}
            aria-hidden
            className="pointer-events-none absolute left-[62%] top-[60%] -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-white/70 animate-cta-ripple"
          />
        )}
        <span className="relative">{label}</span>
      </button>

      {/* Curseur fantôme */}
      {playing && !compact && (
        <svg
          key={`c${cycle}`}
          aria-hidden
          viewBox="0 0 24 24"
          className="pointer-events-none absolute left-[62%] top-[60%] z-10 h-6 w-6 animate-cta-cursor drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]"
        >
          <path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="white" stroke="#0b0f1a" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  )
}
