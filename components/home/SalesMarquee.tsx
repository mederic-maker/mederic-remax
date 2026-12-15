import Image from 'next/image'
import type { Sale } from '@/lib/site-data'

/** Deux rangées de visuels Vendu / Acheté qui défilent en sens inverse. Aucun prix affiché. */
export default function SalesMarquee({ sales }: { sales: Sale[] }) {
  const withPhoto = sales.filter((s) => s.photo)
  if (withPhoto.length === 0) return null
  const half = Math.ceil(withPhoto.length / 2)
  const rows = [withPhoto.slice(0, half), withPhoto.slice(half)]

  return (
    <div className="mask-fade-x flex flex-col gap-4 overflow-hidden">
      {rows.map((row, r) => (
        <div
          key={r}
          className={`flex w-max gap-4 hover:[animation-play-state:paused] ${r === 0 ? 'animate-marquee-slow' : 'animate-marquee-slow-reverse'}`}
        >
          {[...row, ...row].map((s, i) => {
            const sold = s.side === 'vendeur'
            return (
              <figure
                key={i}
                className="spotlight group relative w-[220px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-ink2 sm:w-[260px]"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={s.photo!}
                    alt={`${sold ? 'Vendu' : 'Acheté'} : ${s.address ?? s.area}, ${s.city}`}
                    fill
                    sizes="260px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-ink via-ink/80 to-transparent px-4 pb-3 pt-10">
                  <span className="truncate text-sm text-snow">{s.address ?? s.area}</span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white ${
                      sold ? 'bg-crimson' : 'bg-[#3a3a3e]'
                    }`}
                  >
                    {sold ? 'Vendu' : 'Acheté'}
                  </span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      ))}
    </div>
  )
}
