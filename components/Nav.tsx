'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'
import AttentionCTA from './AttentionCTA'

const LINKS: { label: string; anchor?: string; href?: string }[] = [
  { label: 'Inscriptions', anchor: 'inscriptions' },
  { label: 'Résultats', anchor: 'ventes' },
  { label: 'Qui suis-je', anchor: 'about' },
  { label: 'Méthode', anchor: 'methode' },
  { label: 'Réseaux', anchor: 'reseaux' },
]

export default function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Ferme le menu mobile à chaque navigation
  useEffect(() => setMenuOpen(false), [pathname])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    if (pathname !== '/') {
      window.location.href = `/#${id}`
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'bg-ink/75 backdrop-blur-xl border-white/10 shadow-[0_1px_24px_rgba(0,0,0,0.5)]'
          : 'bg-ink/0 border-transparent'
      }`}
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 h-[76px] lg:h-[88px] flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-3 lg:gap-4" aria-label="Médéric Souccar, accueil">
          <Image src="/brand/monogramme-blanc.png" alt="" width={44} height={40} priority className="h-10 w-auto sm:h-12 lg:h-10 xl:h-14 transition-transform duration-500 group-hover:scale-105" />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[19px] font-medium uppercase tracking-[0.14em] text-snow sm:text-[24px] sm:tracking-[0.16em] lg:whitespace-nowrap lg:text-[16px] xl:text-[26px] 2xl:text-[28px]">Médéric Souccar</span>
            <span className="mt-1.5 hidden whitespace-nowrap text-[10px] lg:max-xl:hidden uppercase tracking-[0.28em] text-ash transition-colors group-hover:text-snow sm:block">
              Courtier immobilier · RE/MAX Vision
            </span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7 whitespace-nowrap">
          {LINKS.map((l) =>
            l.href ? (
              <Link
                key={l.label}
                href={l.href}
                className={`text-xs tracking-[0.08em] uppercase transition-colors link-underline ${
                  pathname === l.href ? 'text-snow' : 'text-ash hover:text-snow'
                }`}
              >
                {l.label}
              </Link>
            ) : (
              <button
                key={l.label}
                onClick={() => scrollTo(l.anchor!)}
                className="text-xs text-ash tracking-[0.08em] uppercase hover:text-snow transition-colors link-underline"
              >
                {l.label}
              </button>
            )
          )}
          <a
            href="tel:+18197439192"
            className="hidden xl:flex items-center gap-2 text-xs tracking-[0.06em] text-fog hover:text-snow transition-colors"
          >
            <Phone size={13} strokeWidth={1.8} className="text-crimson-bright" />
            819-743-9192
          </a>
          <AttentionCTA onClick={() => scrollTo('contact')} />
        </div>

        {/* Mobile : bouton + menu */}
        <div className="flex items-center gap-3 lg:hidden">
        <AttentionCTA compact label="Évaluation" onClick={() => scrollTo('contact')} className="max-[359px]:hidden" />
        <button
          className="lg:hidden p-2 -mr-2 text-snow"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        className={`lg:hidden overflow-hidden bg-ink/95 backdrop-blur-xl border-white/10 transition-[max-height,opacity] duration-300 ease-out ${
          menuOpen ? 'max-h-[520px] opacity-100 border-t' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-1">
          {LINKS.map((l) =>
            l.href ? (
              <Link
                key={l.label}
                href={l.href}
                className="py-3 font-serif text-2xl text-snow border-b border-line"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            ) : (
              <button
                key={l.label}
                onClick={() => scrollTo(l.anchor!)}
                className="py-3 font-serif text-2xl text-snow text-left border-b border-line"
              >
                {l.label}
              </button>
            )
          )}
          <div className="pt-5 flex flex-col gap-3">
            <button onClick={() => scrollTo('contact')} className="btn-dark w-full">
              Évaluation gratuite
            </button>
            <a href="tel:+18197439192" className="btn-ghost w-full">
              <Phone size={13} strokeWidth={1.8} /> 819-743-9192
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
