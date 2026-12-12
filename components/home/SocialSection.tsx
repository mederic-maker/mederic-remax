import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SOCIALS } from '@/lib/site-data'
import { InstagramIcon, FacebookIcon, TikTokIcon } from './SocialIcons'

/** Visuels réels (publications Vendu / Acheté et photos d'inscriptions) pour la mosaïque Instagram */
const MOSAIC = [
  '/ventes/19-boulonnais.jpg',
  '/inscriptions/68-bourdon.jpg',
  '/ventes/240-chalifoux.jpg',
  '/hero/emeraude.jpg',
  '/ventes/3-67-coteau.jpg',
  '/inscriptions/253-laval.jpg',
  '/ventes/36-neufbourg.jpg',
  '/hero/coteau.jpg',
  '/ventes/143-jules-verne.jpg',
]

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export default function SocialSection() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
      {/* Instagram : grande carte avec mosaïque */}
      <a
        href={SOCIALS.instagram.url}
        {...ext}
        className="spotlight group relative overflow-hidden rounded-3xl border border-white/10 bg-ink2 p-3 transition-all duration-500 hover:-translate-y-1 hover:border-white/25 lg:col-span-3"
      >
        <div className="grid grid-cols-3 gap-1.5 overflow-hidden rounded-2xl">
          {MOSAIC.map((src, i) => (
            <div key={src} className="relative aspect-square overflow-hidden">
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
                style={{ transitionDelay: `${i * 40}ms` }}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-3 rounded-2xl bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-7 sm:p-9">
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#f58529,#dd2a7b_45%,#8134af_75%,#515bd4)] text-white shadow-[0_10px_30px_rgba(221,42,123,0.35)]">
              <InstagramIcon size={24} />
            </div>
            <div className="font-serif text-[clamp(30px,3.4vw,44px)] leading-none text-snow">Instagram</div>
            <div className="mt-2 text-md text-fog">{SOCIALS.instagram.handle} · 1 100+ abonnés</div>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-snow px-5 py-2.5 text-sm font-medium text-ink transition-colors group-hover:bg-crimson group-hover:text-white">
            Suivre <ArrowUpRight size={15} />
          </span>
        </div>
      </a>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
        {/* Facebook */}
        <a
          href={SOCIALS.facebook.url}
          {...ext}
          className="spotlight group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_85%_15%,rgba(24,119,242,0.35),transparent_60%),linear-gradient(160deg,#0d1730,#070b16)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#1877f2]/50"
        >
          <div className="flex items-start justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1877f2] text-white">
              <FacebookIcon size={24} />
            </div>
            <ArrowUpRight size={20} className="text-fog transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-snow" />
          </div>
          <div className="mt-10">
            <div className="font-serif text-[34px] leading-none text-snow">Facebook</div>
            <div className="mt-2 text-sm text-fog">1 700+ abonnés · nouvelles inscriptions et ventes</div>
          </div>
        </a>

        {/* TikTok */}
        <a
          href={SOCIALS.tiktok.url}
          {...ext}
          className="spotlight group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_15%_85%,rgba(37,244,238,0.16),transparent_55%),radial-gradient(circle_at_90%_10%,rgba(254,44,85,0.22),transparent_55%),#06080d] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/30"
        >
          <div className="flex items-start justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white ring-1 ring-white/15 [filter:drop-shadow(2px_0_0_rgba(254,44,85,0.7))_drop-shadow(-2px_0_0_rgba(37,244,238,0.7))]">
              <TikTokIcon size={22} />
            </div>
            <ArrowUpRight size={20} className="text-fog transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-snow" />
          </div>
          <div className="mt-10">
            <div className="font-serif text-[34px] leading-none text-snow">TikTok</div>
            <div className="mt-2 text-sm text-fog">
              {SOCIALS.tiktok.handle} · visites vidéo et conseils
            </div>
          </div>
        </a>
      </div>
    </div>
  )
}
