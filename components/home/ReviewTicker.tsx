import { Star } from 'lucide-react'
import type { Review } from '@/lib/site-data'

/** Bandeau d'avis Google qui défile en continu (pause au survol). */
export default function ReviewTicker({ reviews, rating, count, url }: {
  reviews: Review[]; rating: number | null; count: number | null; url: string | null
}) {
  if (!reviews.length) return null
  const items = [...reviews, ...reviews]
  return (
    <div className="relative border-y border-white/10 bg-ink/60 backdrop-blur-sm">
      <div className="flex items-stretch">
        {rating != null && (
          <a
            href={url ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 hidden shrink-0 items-center gap-3 border-r border-white/10 bg-ink px-6 py-4 transition-colors hover:bg-ink2 md:flex"
          >
            <GoogleG />
            <span>
              <span className="flex items-center gap-1.5">
                <span className="font-serif text-2xl leading-none text-snow">{rating.toLocaleString('fr-CA')}</span>
                <Stars />
              </span>
              <span className="block text-2xs uppercase tracking-[0.14em] text-ash">{count} avis Google</span>
            </span>
          </a>
        )}
        <div className="group mask-fade-x flex-1 overflow-hidden py-4">
          <ul className="flex w-max animate-marquee-slow gap-4 group-hover:[animation-play-state:paused]">
            {items.map((r, i) => (
              <li
                key={i}
                aria-hidden={i >= reviews.length}
                className="flex w-[360px] shrink-0 items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy to-crimson-deep text-xs font-medium text-white">
                  {r.name.charAt(0)}
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <span className="text-sm text-snow">{r.name}</span>
                    <Stars size={10} />
                  </span>
                  <span className="line-clamp-2 text-sm leading-snug text-fog">« {r.text} »</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function Stars({ n = 5, size = 12 }: { n?: number; size?: number }) {
  return (
    <span className="flex gap-0.5 text-[#f5b301]" aria-label={`${n} sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} fill={i < Math.round(n) ? 'currentColor' : 'none'} strokeWidth={1.5} />
      ))}
    </span>
  )
}

export function GoogleG({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
    </svg>
  )
}
