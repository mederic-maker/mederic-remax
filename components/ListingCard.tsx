import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, BedDouble, Bath, Ruler } from 'lucide-react'
import type { Listing } from '@/types'
import { formatPrice } from '@/lib/format'

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  actif:      { label: 'Nouveau',    cls: 'bg-black text-white' },
  sous_offre: { label: 'Sous offre', cls: 'bg-accent text-white' },
  vendu:      { label: 'Vendu',      cls: 'bg-gray text-white' },
  retiré:     { label: 'Retiré',     cls: 'bg-light text-mid' },
}

export default function ListingCard({ listing }: { listing: Listing }) {
  const badge = STATUS_BADGE[listing.status] ?? STATUS_BADGE.actif
  const photo = listing.photos?.[0]

  return (
    <Link href={`/listings/${listing.id}`} className="group block">
      <article className="bg-white border border-border overflow-hidden cursor-pointer card-hover h-full">
        <div className="h-[230px] overflow-hidden bg-[#e8e8e4] relative">
          {photo ? (
            <Image
              src={photo}
              alt={listing.address}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-gray">
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M3 11l9-8 9 8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5 9.5V21h14V9.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10 21v-6h4v6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-2xs uppercase tracking-[0.16em]">Photos à venir</span>
            </div>
          )}
          <span className={`absolute top-4 left-4 text-2xs tracking-[0.12em] uppercase px-3 py-1 rounded-[1px] font-medium ${badge.cls}`}>
            {badge.label}
          </span>
          <span className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center
            opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            <ArrowUpRight size={16} className="text-black" />
          </span>
        </div>
        <div className="p-6">
          <div className="font-serif text-[26px] font-medium text-black mb-1 group-hover:text-accent transition-colors">
            {formatPrice(listing.price)}
          </div>
          <div className="text-sm text-gray mb-4">{listing.address}, {listing.city}</div>
          <div className="flex gap-5 text-xs text-mid pt-4 border-t border-border">
            <span className="flex items-center gap-1.5">
              <BedDouble size={14} strokeWidth={1.6} className="text-gray" /> {listing.bedrooms} ch.
            </span>
            <span className="flex items-center gap-1.5">
              <Bath size={14} strokeWidth={1.6} className="text-gray" /> {listing.bathrooms} sdb.
            </span>
            <span className="flex items-center gap-1.5">
              <Ruler size={14} strokeWidth={1.6} className="text-gray" /> {listing.sqft.toLocaleString('fr-CA')} pi²
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
