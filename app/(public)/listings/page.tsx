import { createClient } from '@/lib/supabase/server'
import ListingCard from '@/components/ListingCard'
import Reveal from '@/components/Reveal'
import { ArrowRight } from 'lucide-react'
import type { Listing } from '@/types'
import type { Metadata } from 'next'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Propriétés à vendre — Médéric Souccar, Courtier Immobilier',
  description:
    "Découvrez les propriétés à vendre à Gatineau, Aylmer et dans l'Outaouais. Maisons, condos et plus, avec accompagnement personnalisé.",
}

export default async function ListingsPage() {
  const supabase = await createClient()
  const { data: listings } = await supabase
    .from('listings')
    .select('*')
    .neq('status', 'retiré')
    .order('created_at', { ascending: false })

  const active = listings?.filter((l: Listing) => l.status === 'actif') ?? []
  const others = listings?.filter((l: Listing) => l.status !== 'actif') ?? []

  return (
    <div className="section-pad py-20 min-h-[60vh]">
      <div className="mb-14 max-w-[720px]">
        <div className="eyebrow mb-4 animate-fade-up">Propriétés</div>
        <h1 className="font-serif text-[clamp(38px,4.5vw,56px)] font-normal leading-[1.1] text-black mb-4 animate-fade-up [animation-delay:100ms]">
          Les inscriptions <em className="italic text-accent">du moment</em>
        </h1>
        <p className="text-lg text-mid leading-[1.8] animate-fade-up [animation-delay:200ms]">
          Chaque propriété est présentée avec soin. Une question, une visite ?
          Contactez-moi directement depuis la fiche.
        </p>
      </div>

      {active.length > 0 && (
        <section className="mb-20">
          <h2 className="text-xs uppercase tracking-[0.12em] text-gray mb-6 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-accent inline-block" />
            À vendre ({active.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {active.map((l: Listing, i: number) => (
              <Reveal key={l.id} delay={(i % 3) * 100}>
                <ListingCard listing={l} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section>
          <h2 className="text-xs uppercase tracking-[0.12em] text-gray mb-6 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-gray inline-block" />
            Vendues ou sous offre ({others.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 opacity-80">
            {others.map((l: Listing, i: number) => (
              <Reveal key={l.id} delay={(i % 3) * 100}>
                <ListingCard listing={l} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {(!listings || listings.length === 0) && (
        <div className="border border-border bg-white px-8 py-16 text-center max-w-[560px]">
          <p className="font-serif text-2xl text-black mb-3">Aucune inscription publique pour le moment</p>
          <p className="text-md text-mid leading-[1.8] mb-8">
            De nouvelles propriétés arrivent régulièrement — et certaines se vendent
            avant même d&apos;être affichées. Dites-moi ce que vous cherchez.
          </p>
          <a href="/#contact" className="btn-dark">
            Me parler de votre recherche <ArrowRight size={13} strokeWidth={1.8} />
          </a>
        </div>
      )}
    </div>
  )
}

export const dynamic = 'force-dynamic'
