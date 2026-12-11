'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'

const LINKS = [
  { label: 'Résultats', anchor: 'ventes' },
  { label: 'Qui suis-je', anchor: 'about' },
  { label: 'Méthode', anchor: 'methode' },
  { label: 'Avis', anchor: 'avis' },
  { label: 'Propriétés', href: '/listings' },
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
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 py-[18px] flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2.5 group" aria-label="Accueil">
          <span className="flex h-9 w-9 items-center justify-center self-center rounded-full border border-gold/50 font-serif text-md italic text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
            MS
          </span>
          <span className="font-serif text-xl font-medium text-snow tracking-[0.02em]">
            Médéric Souccar
          </span>
          <span className="hidden sm:block text-2xs uppercase tracking-[0.16em] text-ash group-hover:text-snow transition-colors">
            RE/MAX Vision
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-7">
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
            className="hidden lg:flex items-center gap-2 text-xs tracking-[0.06em] text-fog hover:text-gold transition-colors"
          >
            <Phone size={13} strokeWidth={1.8} className="text-gold" />
            819-743-9192
          </a>
          <button onClick={() => scrollTo('contact')} className="btn-dark !py-2.5 text-[11px]">
            Évaluation gratuite
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 -mr-2 text-snow"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile panel */}
      <div
        className={`md:hidden overflow-hidden bg-ink/95 backdrop-blur-xl border-white/10 transition-[max-height,opacity] duration-300 ease-out ${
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
