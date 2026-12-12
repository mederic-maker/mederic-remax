'use client'
import Image from 'next/image'
import { ArrowUpRight, Bath, BedDouble, CalendarCheck } from 'lucide-react'
import type { Listing } from '@/lib/site-data'
import { goToContact } from './IntentPicker'

const money = (n: number) => `${n.toLocaleString('fr-CA')} $`

export default function ListingsGrid({ listings }: { listings: Listing[] }) {
  const [first, ...rest] = listings
  if (!first) return null
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <Card l={first} big />
      {rest.map((l) => (
        <Card key={l.address} l={l} />
      ))}
    </div>
  )
}

function Card({ l, big = false }: { l: Listing; big?: boolean }) {
  const ask = () =>
    goToContact(
      `Bonjour Médéric, je suis intéressé(e) par ${l.rent ? 'la location au' : 'la propriété au'} ${l.address}, ${l.city}. J'aimerais avoir plus d'informations ou planifier une visite.`
    )
  return (
    <article
      className={`spotlight group relative overflow-hidden rounded-3xl border border-white/10 bg-ink2 text-left transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_30px_70px_rgba(0,0,0,0.6)] ${
        big ? 'lg:col-span-2 lg:row-span-2' : ''
      }`}
    >
      <div className={`relative w-full overflow-hidden ${big ? 'aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[560px]' : 'aspect-[4/3]'}`}>
        <Image
          src={l.photo}
          alt={`${l.type} au ${l.address}, ${l.city}`}
          fill
          sizes={big ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 1024px) 100vw, 33vw'}
          className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-2xs font-semibold uppercase tracking-[0.16em] text-white ${
            l.rent ? 'bg-navy' : 'bg-crimson'
          }`}
        >
          {l.rent ? 'À louer' : 'À vendre'}
        </span>
        <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-white/20 bg-ink/55 px-3 py-1.5 text-2xs font-medium uppercase tracking-[0.14em] text-snow backdrop-blur transition-all duration-300 group-hover:border-white/40 group-hover:bg-crimson">
          Voir la fiche <ArrowUpRight size={13} />
        </span>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <div className={`font-serif leading-none text-snow ${big ? 'text-[clamp(36px,4.4vw,60px)]' : 'text-[34px]'}`}>
            {money(l.price)}
            {l.rent && <span className="ml-1 font-sans text-base text-fog">/ mois</span>}
          </div>
          <div className="mt-2 text-md text-snow">{l.address}</div>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-fog">
            <span>{l.city} · {l.type}</span>
            <span className="flex items-center gap-1.5"><BedDouble size={14} className="text-navy-soft" /> {l.beds}</span>
            <span className="flex items-center gap-1.5"><Bath size={14} className="text-navy-soft" /> {l.baths}</span>
          </div>
          <button
            type="button"
            onClick={ask}
            className="pointer-events-auto relative z-10 mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-snow backdrop-blur transition-colors hover:border-crimson-bright hover:bg-crimson"
          >
            <CalendarCheck size={14} /> Demander une visite
          </button>
        </div>
      </div>
      <a
        href={l.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Voir la fiche RE/MAX du ${l.address}, ${l.city}`}
        className="absolute inset-0"
      />
    </article>
  )
}
