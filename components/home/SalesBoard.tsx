'use client'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import { ChevronDown, Clock, TrendingUp } from 'lucide-react'
import type { Sale, SaleSide } from '@/lib/site-data'
import { formatNumber } from './BigNumber'

const TABS: { key: 'tous' | SaleSide; label: string }[] = [
  { key: 'tous', label: 'Toutes' },
  { key: 'vendeur', label: 'Côté vendeur' },
  { key: 'acheteur', label: 'Côté acheteur' },
]

const monthYear = (d: string) =>
  new Intl.DateTimeFormat('fr-CA', { month: 'long', year: 'numeric' }).format(new Date(`${d}T12:00:00`))

function ratio(s: Sale) {
  return s.listPrice ? Math.round((s.price / s.listPrice) * 1000) / 10 : null
}

function SaleCard({ sale }: { sale: Sale }) {
  const r = ratio(sale)
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink2 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
      <div className="relative h-[220px] overflow-hidden">
        {sale.photo ? (
          <Image
            src={sale.photo}
            alt={sale.address ?? `${sale.type} à ${sale.area}`}
            fill
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,180,122,0.18),transparent_60%),linear-gradient(160deg,#1b1b1a,#0d0d0c)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-2xs font-semibold uppercase tracking-[0.16em] text-ink">
          {sale.side === 'acheteur' ? 'Acheté' : 'Vendu'}
        </span>
        {r != null && r >= 100 && (
          <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-white/15 bg-ink/70 px-3 py-1 text-2xs uppercase tracking-[0.12em] text-gold-pale backdrop-blur">
            <TrendingUp size={11} /> {r.toLocaleString('fr-CA')} % du prix demandé
          </span>
        )}
        <div className="absolute bottom-4 left-5 right-5">
          <div className="font-serif text-[34px] leading-none text-snow">{formatNumber(sale.price, 'money')}</div>
        </div>
      </div>
      <div className="p-5">
        <div className="text-md text-snow">{sale.address ?? sale.area}</div>
        <div className="mt-0.5 text-sm text-ash">
          {sale.address ? `${sale.area}, ` : ''}
          {sale.city} · {sale.type}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-fog">
          <span className="capitalize">{monthYear(sale.date)}</span>
          {sale.daysOnMarket != null && (
            <span className="flex items-center gap-1.5">
              <Clock size={12} className="text-gold" /> {sale.daysOnMarket} jour{sale.daysOnMarket > 1 ? 's' : ''}
            </span>
          )}
          <span className="uppercase tracking-[0.1em] text-ash">
            {sale.side === 'vendeur' ? 'Côté vendeur' : 'Côté acheteur'}
          </span>
        </div>
      </div>
    </article>
  )
}

function GhostCard({ i }: { i: number }) {
  return (
    <div className="flex h-[340px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-gold/40 bg-gold/[0.03] p-6 text-center">
      <span className="font-serif text-3xl text-gold/70">Vente n° {i}</span>
      <span className="todo">À compléter · SALES</span>
      <span className="max-w-[220px] text-xs leading-relaxed text-ash">
        Quartier, prix, prix demandé, jours sur le marché, date, photo
      </span>
    </div>
  )
}

export default function SalesBoard({ sales, draft }: { sales: Sale[]; draft: boolean }) {
  const [tab, setTab] = useState<'tous' | SaleSide>('tous')
  const [showTable, setShowTable] = useState(false)

  const filtered = useMemo(() => (tab === 'tous' ? sales : sales.filter((s) => s.side === tab)), [sales, tab])

  if (sales.length === 0) {
    if (!draft) return null
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <GhostCard key={i} i={i} />
        ))}
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const count = t.key === 'tous' ? sales.length : sales.filter((s) => s.side === t.key).length
          if (count === 0) return null
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.1em] transition-colors ${
                tab === t.key
                  ? 'border-gold bg-gold text-ink'
                  : 'border-white/15 text-fog hover:border-white/40 hover:text-snow'
              }`}
            >
              {t.label} <span className="opacity-60">({count})</span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 6).map((s, i) => (
          <SaleCard key={`${s.date}-${s.area}-${i}`} sale={s} />
        ))}
      </div>

      {filtered.length > 0 && (
        <div className="mt-10">
          <button
            onClick={() => setShowTable((v) => !v)}
            aria-expanded={showTable}
            className="mx-auto flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-fog transition-colors hover:text-gold"
          >
            {showTable ? 'Masquer' : 'Voir'} toutes les transactions ({filtered.length})
            <ChevronDown size={14} className={`transition-transform ${showTable ? 'rotate-180' : ''}`} />
          </button>

          <div className={`grid transition-[grid-template-rows] duration-500 ${showTable ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <div className="overflow-hidden">
              <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-white/[0.03] text-2xs uppercase tracking-[0.14em] text-ash">
                    <tr>
                      <th className="px-5 py-4 font-normal">Date</th>
                      <th className="px-5 py-4 font-normal">Secteur</th>
                      <th className="px-5 py-4 font-normal">Type</th>
                      <th className="px-5 py-4 font-normal">Côté</th>
                      <th className="px-5 py-4 text-right font-normal">Jours</th>
                      <th className="px-5 py-4 text-right font-normal">Prix vendu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filtered.map((s, i) => (
                      <tr key={i} className="transition-colors hover:bg-white/[0.03]">
                        <td className="whitespace-nowrap px-5 py-3.5 capitalize text-fog">{monthYear(s.date)}</td>
                        <td className="px-5 py-3.5 text-snow">
                          {s.area}
                          <span className="text-ash">, {s.city}</span>
                        </td>
                        <td className="px-5 py-3.5 text-fog">{s.type}</td>
                        <td className="px-5 py-3.5 capitalize text-fog">{s.side}</td>
                        <td className="px-5 py-3.5 text-right tabular-nums text-fog">{s.daysOnMarket ?? '—'}</td>
                        <td className="px-5 py-3.5 text-right font-medium tabular-nums text-gold-pale">
                          {formatNumber(s.price, 'money')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
