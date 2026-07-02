import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import Reveal from '@/components/Reveal'
import { formatPrice } from '@/lib/format'
import { ArrowLeft, BedDouble, Bath, Ruler, Hash, MapPin } from 'lucide-react'

export const revalidate = 60

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  actif:      { label: 'Actif',      cls: 'bg-black text-white' },
  sous_offre: { label: 'Sous offre', cls: 'bg-accent text-white' },
  vendu:      { label: 'Vendu',      cls: 'bg-gray text-white' },
}

export default async function ListingPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()
  const { data: listing } = await supabase
    .from('listings')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!listing) notFound()

  const badge = STATUS_BADGE[listing.status] ?? STATUS_BADGE.actif
  const photos: string[] = listing.photos ?? []

  return (
    <div className="min-h-screen">
      {/* Galerie */}
      <div className="relative">
        {photos.length > 0 ? (
          <div
            className={`grid gap-px bg-border h-[420px] md:h-[520px] ${
              photos.length === 1
                ? 'grid-cols-1'
                : photos.length === 2
                ? 'grid-cols-2'
                : 'grid-cols-2 md:grid-cols-[2fr_1fr] md:grid-rows-2'
            }`}
          >
            {photos.slice(0, 3).map((photo: string, i: number) => (
              <div
                key={i}
                className={`relative overflow-hidden bg-[#e8e8e4] group ${
                  photos.length >= 3 && i === 0 ? 'md:row-span-2 max-md:col-span-2' : ''
                }`}
              >
                <Image
                  src={photo}
                  alt={`${listing.address} — photo ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes={i === 0 ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 50vw, 33vw'}
                  priority={i === 0}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="h-[360px] bg-surface flex flex-col items-center justify-center gap-3 text-gray border-b border-border">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.9">
              <path d="M3 11l9-8 9 8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5 9.5V21h14V9.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 21v-6h4v6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-2xs uppercase tracking-[0.16em]">Photos à venir</span>
          </div>
        )}
        {photos.length > 3 && (
          <span className="absolute bottom-4 right-4 bg-black/70 text-white text-2xs uppercase tracking-[0.12em] px-3 py-1.5 rounded-sm backdrop-blur">
            +{photos.length - 3} photos — contactez-moi pour tout voir
          </span>
        )}
      </div>

      {/* Contenu */}
      <div className="section-pad py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-14">
        <div>
          <Link
            href="/listings"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.1em] text-gray hover:text-black transition-colors mb-8"
          >
            <ArrowLeft size={13} strokeWidth={1.8} /> Toutes les propriétés
          </Link>

          <div className="animate-fade-up">
            <span className={`inline-block text-2xs tracking-[0.12em] uppercase px-3 py-1 mb-4 rounded-[1px] font-medium ${badge.cls}`}>
              {badge.label}
            </span>
            <h1 className="font-serif text-[clamp(40px,4.5vw,56px)] font-normal text-black mb-2 leading-none">
              {formatPrice(listing.price)}
            </h1>
            <p className="text-lg text-mid mb-10 flex items-center gap-2">
              <MapPin size={15} strokeWidth={1.6} className="text-accent" />
              {listing.address}, {listing.city}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border border border-border mb-12 animate-fade-up [animation-delay:120ms]">
            {[
              { icon: BedDouble, value: listing.bedrooms, label: 'Chambres' },
              { icon: Bath, value: listing.bathrooms, label: 'Salles de bain' },
              { icon: Ruler, value: listing.sqft.toLocaleString('fr-CA'), label: 'Pi²' },
              ...(listing.mls_number ? [{ icon: Hash, value: listing.mls_number, label: 'MLS' }] : []),
            ].map((f) => (
              <div key={f.label} className="bg-white px-6 py-6">
                <f.icon size={18} strokeWidth={1.4} className="text-accent mb-3" />
                <div className="font-serif text-2xl text-black">{f.value}</div>
                <div className="text-2xs uppercase tracking-[0.1em] text-gray mt-1">{f.label}</div>
              </div>
            ))}
          </div>

          {listing.description && (
            <Reveal>
              <h2 className="section-title mb-5">Description</h2>
              <p className="text-lg text-mid leading-[1.85] whitespace-pre-wrap max-w-[640px]">
                {listing.description}
              </p>
            </Reveal>
          )}
        </div>

        {/* Contact latéral */}
        <aside className="border border-border bg-white p-8 rounded-sm self-start lg:sticky top-24">
          <h3 className="font-serif text-2xl mb-1.5">Intéressé par cette propriété ?</h3>
          <p className="text-sm text-gray mb-7 leading-relaxed">
            Planifiez une visite ou posez vos questions — réponse en moins de 24 h.
          </p>
          <ContactForm listingId={listing.id} />
        </aside>
      </div>
    </div>
  )
}
