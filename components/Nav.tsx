'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'

const LINKS = [
  { label: 'Propriétés', href: '/listings' },
  { label: 'Services', anchor: 'services' },
  { label: 'À propos', anchor: 'about' },
  { label: 'FAQ', anchor: 'faq' },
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
          ? 'bg-white/90 backdrop-blur-md border-border shadow-[0_1px_20px_rgba(17,17,17,0.05)]'
          : 'bg-white border-border'
      }`}
    >
      <div className="section-pad py-[16px] flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2.5 group" aria-label="Accueil">
          <span className="font-serif text-xl font-medium text-black tracking-[0.02em]">
            Médéric Souccar
          </span>
          <span className="hidden sm:block text-2xs uppercase tracking-[0.16em] text-gray group-hover:text-accent transition-colors">
            RE/MAX Vision
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) =>
            l.href ? (
              <Link
                key={l.label}
                href={l.href}
                className={`text-xs tracking-[0.08em] uppercase transition-colors link-underline ${
                  pathname === l.href ? 'text-black' : 'text-gray hover:text-black'
                }`}
              >
                {l.label}
              </Link>
            ) : (
              <button
                key={l.label}
                onClick={() => scrollTo(l.anchor!)}
                className="text-xs text-gray tracking-[0.08em] uppercase hover:text-black transition-colors link-underline"
              >
                {l.label}
              </button>
            )
          )}
          <a
            href="tel:+18197439192"
            className="flex items-center gap-2 text-xs tracking-[0.06em] text-mid hover:text-accent transition-colors"
          >
            <Phone size={13} strokeWidth={1.8} />
            819-743-9192
          </a>
          <button onClick={() => scrollTo('contact')} className="btn-dark !py-2.5 text-[11px]">
            Évaluation gratuite
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 -mr-2 text-black"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile panel */}
      <div
        className={`md:hidden overflow-hidden bg-white border-border transition-[max-height,opacity] duration-300 ease-out ${
          menuOpen ? 'max-h-[420px] opacity-100 border-t' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-1">
          {LINKS.map((l) =>
            l.href ? (
              <Link
                key={l.label}
                href={l.href}
                className="py-3 font-serif text-2xl text-black border-b border-border"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            ) : (
              <button
                key={l.label}
                onClick={() => scrollTo(l.anchor!)}
                className="py-3 font-serif text-2xl text-black text-left border-b border-border"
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
