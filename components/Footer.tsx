import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/10 text-snow">
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Marque */}
        <div>
          <div className="font-serif text-3xl mb-3">Médéric Souccar</div>
          <p className="text-xs uppercase tracking-[0.14em] text-gold mb-5">
            Courtier immobilier résidentiel · RE/MAX Vision
          </p>
          <p className="text-md text-fog leading-[1.8] max-w-[320px]">
            Vendre ou acheter avec confiance à Gatineau et partout dans l&apos;Outaouais.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <div className="text-xs uppercase tracking-[0.14em] text-ash mb-5">Navigation</div>
          <ul className="flex flex-col gap-3 text-md">
            <li><Link href="/" className="text-fog hover:text-snow transition-colors link-underline">Accueil</Link></li>
            <li><Link href="/listings" className="text-fog hover:text-snow transition-colors link-underline">Propriétés</Link></li>
            <li><Link href="/#ventes" className="text-fog hover:text-snow transition-colors link-underline">Résultats</Link></li>
            <li><Link href="/#about" className="text-fog hover:text-snow transition-colors link-underline">Qui suis-je</Link></li>
            <li><Link href="/#avis" className="text-fog hover:text-snow transition-colors link-underline">Avis</Link></li>
            <li><Link href="/#contact" className="text-fog hover:text-snow transition-colors link-underline">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="text-xs uppercase tracking-[0.14em] text-ash mb-5">Contact</div>
          <ul className="flex flex-col gap-4 text-md">
            <li>
              <a href="tel:+18197439192" className="flex items-center gap-3 text-fog hover:text-snow transition-colors">
                <Phone size={15} strokeWidth={1.6} className="text-gold" /> 819-743-9192
              </a>
            </li>
            <li>
              <a href="mailto:mederic@medericsouccar.com" className="flex items-center gap-3 text-fog hover:text-snow transition-colors">
                <Mail size={15} strokeWidth={1.6} className="text-gold" /> mederic@medericsouccar.com
              </a>
            </li>
            <li className="flex items-center gap-3 text-fog">
              <MapPin size={15} strokeWidth={1.6} className="text-gold" /> Gatineau · Aylmer · Outaouais
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 py-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
        <span className="text-xs text-ash">
          © {new Date().getFullYear()} Médéric Souccar. Tous droits réservés.
        </span>
        <span className="text-xs text-ash">
          Courtier immobilier résidentiel · RE/MAX Vision · 225, boul. de la Gappe, unité 102, Gatineau
        </span>
      </div>
    </footer>
  )
}
