import { ArrowUpRight } from 'lucide-react'
import { GoogleG, Stars } from '@/components/home/ReviewTicker'

type Props = {
  rating: number | null
  count: number | null
  url: string | null
  volume: number | null
  volumeYear: number | null
  volumePlus: boolean
  latest?: string | null
  className?: string
}

/** Bandeau plein (non transparent) sous la photo : note Google + volume de ventes. */
export default function HeroStats({ rating, count, url, volume, volumeYear, volumePlus, latest, className = '' }: Props) {
  if (rating == null && volume == null) return null
  const both = rating != null && volume != null
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-ink2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] ${className}`}
    >
      <div className="h-1 w-full bg-crimson-bright" />
      <div className={`grid ${both ? 'grid-cols-2' : 'grid-cols-1'} divide-x divide-white/10`}>
        {rating != null && (
          <a
            href={url ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-center gap-2 px-5 py-5 transition-colors hover:bg-white/[0.03] sm:px-7 sm:py-6"
          >
            <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-snow/80">
              <GoogleG size={18} /> Avis Google
            </span>
            <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-serif text-[44px] leading-none text-snow sm:text-[56px]">
                {rating.toLocaleString('fr-CA')}
              </span>
              <Stars n={rating} size={16} />
            </span>
            <span className="flex items-center gap-1 text-sm text-snow/75">
              {count ? `${count} avis sur Google` : 'Note moyenne'}
              <ArrowUpRight size={14} className="text-crimson-bright opacity-0 transition-opacity group-hover:opacity-100" />
            </span>
          </a>
        )}
        {volume != null && (
          <div className="flex flex-col justify-center gap-2 px-5 py-5 sm:px-7 sm:py-6">
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-snow/80">
              {volumeYear ? `Ventes ${volumeYear}` : 'Volume conclu'}
            </span>
            <span className="font-serif text-[44px] leading-none text-snow sm:text-[56px]">
              {(volume / 1_000_000).toLocaleString('fr-CA', { maximumFractionDigits: 1 })}&nbsp;M$
              {volumePlus ? <span className="text-crimson-bright">+</span> : null}
            </span>
            <span className="truncate text-sm text-snow/75">{latest ? `Dernière : ${latest}` : 'en transactions conclues'}</span>
          </div>
        )}
      </div>
    </div>
  )
}
