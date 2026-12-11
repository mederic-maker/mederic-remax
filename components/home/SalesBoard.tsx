'use client'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Sale, SaleSide } from '@/lib/site-data'
import { formatNumber } from './BigNumber'

const TABS: { key: 'tous' | SaleSide; label: string }[] = [
  { key: 'tous', label: 'Toutes' },
  { key: 'vendeur', label: 'Vendues' },
  { key: 'acheteur', label: 'Achetées' },
]

const monthYear = (d: string) =>
  new Intl.DateTimeFormat('fr-CA', { month: 'long', year: 'numeric' }).format(new Date(`${d}T12:00:00`))

function SaleCard({ sale }: { sale: Sale }) {
  const sold = sale.side === 'vendeur'
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink2 transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
      <div className="relative aspect-[4/5] overflow-hidden">
        {sale.photo ? (
          <Image
            src={sale.photo}
            alt={`${sold ? 'Vendu' : 'Acheté'} : ${sale.type.toLowerCase()} ${sale.area}, ${sale.city}`}
            fill
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
            sizes="(max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,rgba(59,108,240,0.28),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(179,18,31,0.28),transparent_55%),linear-gradient(160deg,#0d1424,#05070c)]">
            <Image src="/brand/monogramme-blanc.png" alt="" width={86} height={78} className="opacity-80" />
            <span className="font-serif text-4xl uppercase tracking-[0.06em] text-snow">{sold ? 'Vendu' : 'Acheté'}</span>
            <span className="text-2xs uppercase tracking-[0.2em] text-fog">{sale.city}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <div className="flex flex-col-reverse items-start justify-between gap-2 sm:flex-row sm:gap-3">
          <div className="font-serif text-[22px] leading-none text-snow sm:text-[30px]">{formatNumber(sale.price, 'money')}</div>
          <span
            className={`mt-1 shrink-0 rounded-full px-2.5 py-1 text-2xs font-semibold uppercase tracking-[0.14em] text-white ${
              sold ? 'bg-crimson' : 'bg-navy'
            }`}
          >
            {sold ? 'Vendu' : 'Acheté'}
          </span>
        </div>
        <div className="mt-2 text-sm text-snow sm:mt-3 sm:text-md">{sale.address ?? sale.area}</div>
        <div className="mb-4 text-xs text-ash sm:text-sm">
          {sale.city} · {sale.type}
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-1 border-t border-white/10 pt-3 text-2xs text-fog sm:pt-4 sm:text-xs">
          <span className="capitalize">{monthYear(sale.date)}</span>
          <span className="uppercase tracking-[0.1em] text-ash">{sold ? 'Côté vendeur' : 'Côté acheteur'}</span>
        </div>
      </div>
    </article>
  )
}

export default function SalesBoard({ sales }: { sales: Sale[]; draft?: boolean }) {
  const [tab, setTab] = useState<'tous' | SaleSide>('tous')
  const [all, setAll] = useState(false)
  const filtered = useMemo(() => (tab === 'tous' ? sales : sales.filter((s) => s.side === tab)), [sales, tab])
  if (sales.length === 0) return null
  const shown = all ? filtered : filtered.slice(0, 8)

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist">
        {TABS.map((t) => {
          const count = t.key === 'tous' ? sales.length : sales.filter((s) => s.side === t.key).length
          if (count === 0) return null
          const active = tab === t.key
          return (
            <button
              key={t.key}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.key)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.1em] transition-colors ${
                active ? 'border-snow bg-snow text-ink' : 'border-white/15 text-fog hover:border-white/40 hover:text-snow'
              }`}
            >
              {t.label} <span className="opacity-60">({count})</span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {shown.map((s, i) => (
          <SaleCard key={`${s.date}-${s.area}-${i}`} sale={s} />
        ))}
      </div>

      {filtered.length > 8 && (
        <button
          onClick={() => setAll((v) => !v)}
          aria-expanded={all}
          className="mx-auto mt-10 flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.14em] text-fog transition-colors hover:border-white/40 hover:text-snow"
        >
          {all ? 'Voir moins' : `Voir les ${filtered.length} transactions`}
          <ChevronDown size={14} className={`transition-transform ${all ? 'rotate-180' : ''}`} />
        </button>
      )}
    </div>
  )
}
