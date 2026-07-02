import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="section-pad py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Marque */}
        <div>
          <div className="font-serif text-3xl mb-3">Médéric Souccar</div>
          <p className="text-xs uppercase tracking-[0.14em] text-white/50 mb-5">
            Courtier immobilier agréé · RE/MAX Vision
          </p>
          <p className="text-md text-white/60 leading-[1.8] max-w-[320px]">
            Vendre ou acheter avec confiance à Gatineau et partout dans l&apos;Outaouais.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <div className="text-xs uppercase tracking-[0.14em] text-white/40 mb-5">Navigation</div>
          <ul className="flex flex-col gap-3 text-md">
            <li><Link href="/" className="text-white/70 hover:text-white transition-colors link-underline">Accueil</Link></li>
            <li><Link href="/listings" className="text-white/70 hover:text-white transition-colors link-underline">Propriétés</Link></li>
            <li><Link href="/#services" className="text-white/70 hover:text-white transition-colors link-underline">Services</Link></li>
            <li><Link href="/#about" className="text-white/70 hover:text-white transition-colors link-underline">À propos</Link></li>
            <li><Link href="/#contact" className="text-white/70 hover:text-white transition-colors link-underline">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="text-xs uppercase tracking-[0.14em] text-white/40 mb-5">Contact</div>
          <ul className="flex flex-col gap-4 text-md">
            <li>
              <a href="tel:+18197439192" className="flex items-center gap-3 text-white/70 hover:text-white transition-colors">
                <Phone size={15} strokeWidth={1.6} className="text-accent" /> 819-743-9192
              </a>
            </li>
            <li>
              <a href="mailto:mederic@medericsouccar.com" className="flex items-center gap-3 text-white/70 hover:text-white transition-colors">
                <Mail size={15} strokeWidth={1.6} className="text-accent" /> mederic@medericsouccar.com
              </a>
            </li>
            <li className="flex items-center gap-3 text-white/70">
              <MapPin size={15} strokeWidth={1.6} className="text-accent" /> Gatineau · Aylmer · Outaouais
            </li>
          </ul>
        </div>
      </div>

      <div className="section-pad py-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
        <span className="text-xs text-white/40">
          © {new Date().getFullYear()} Médéric Souccar. Tous droits réservés.
        </span>
        <span className="text-xs text-white/40">
          Courtier immobilier agréé · RE/MAX Vision · Gatineau, QC
        </span>
      </div>
    </footer>
  )
}
