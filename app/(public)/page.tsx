import { createClient } from '@/lib/supabase/server'
import ListingCard from '@/components/ListingCard'
import ContactForm from '@/components/ContactForm'
import Reveal from '@/components/Reveal'
import StatCounter from '@/components/StatCounter'
import Faq from '@/components/Faq'
import {
  ArrowDown,
  ArrowRight,
  KeyRound,
  LineChart,
  Search,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Handshake,
  Clock,
} from 'lucide-react'
import type { Listing } from '@/types'

export const dynamic = 'force-dynamic'

const SERVICES = [
  {
    icon: Search,
    title: 'Acheter',
    text: "Recherche ciblée selon vos critères, visites accompagnées, négociation serrée et suivi complet jusqu'à la remise des clés chez le notaire.",
  },
  {
    icon: KeyRound,
    title: 'Vendre',
    text: "Mise en marché soignée, diffusion Centris/MLS et réseau RE/MAX, mise en valeur de votre propriété et négociation pour en obtenir le meilleur prix.",
  },
  {
    icon: LineChart,
    title: 'Évaluation gratuite',
    text: "Analyse comparative de marché détaillée pour connaître la vraie valeur de votre propriété — sans frais, sans engagement.",
  },
]

const STEPS = [
  { n: '01', title: 'Rencontre & évaluation', text: 'On discute de votre projet et je vous remets une évaluation documentée de votre propriété.' },
  { n: '02', title: 'Mise en marché', text: 'Photos, fiche Centris/MLS, diffusion sur le réseau RE/MAX et auprès de mes acheteurs actifs.' },
  { n: '03', title: 'Visites & offres', text: "J'organise les visites, je qualifie les acheteurs et je négocie chaque offre à votre avantage." },
  { n: '04', title: 'Notaire & clés', text: "Je coordonne inspection, financement et notaire jusqu'à la signature. Vous n'avez qu'à célébrer." },
]

const VALUES = [
  { icon: Clock, title: 'Disponible, vraiment', text: 'Réponse rapide, soirs et fins de semaine inclus. Votre projet ne prend pas de pause, moi non plus.' },
  { icon: ShieldCheck, title: 'Encadré et rigoureux', text: "Courtier agréé, pratique encadrée par l'OACIQ : chaque étape est faite dans les règles de l'art." },
  { icon: Handshake, title: 'Le client avant tout', text: "Des conseils francs, même quand ça veut dire attendre ou négocier plus fort. Votre intérêt d'abord." },
]

export default async function HomePage() {
  let listings: Listing[] = []
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('listings')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(3)
    listings = data || []
  } catch (e) {
    listings = []
  }

  return (
    <>
      {/* HERO */}
      <section className="relative grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] min-h-[calc(100vh-63px)] border-b border-border">
        <div className="section-pad py-16 lg:py-20 flex flex-col justify-center lg:border-r border-border">
          <div className="eyebrow mb-[22px] animate-fade-up">Courtier immobilier — Gatineau</div>
          <h1 className="font-serif text-[clamp(44px,5.5vw,76px)] font-normal leading-[1.06] tracking-[-0.01em] text-black mb-7 animate-fade-up [animation-delay:120ms]">
            Vendre ou acheter<br />
            <em className="italic font-light text-accent">avec confiance</em><br />
            dans l&apos;Outaouais
          </h1>
          <p className="text-lg text-mid leading-[1.8] max-w-[440px] mb-11 animate-fade-up [animation-delay:240ms]">
            Accompagnement personnalisé à chaque étape. Une connaissance approfondie
            du marché de Gatineau et de ses environs pour maximiser votre transaction.
          </p>
          <div className="flex gap-4 flex-wrap animate-fade-up [animation-delay:360ms]">
            <a href="/listings" className="btn-dark">
              Voir les propriétés <ArrowRight size={13} strokeWidth={1.8} />
            </a>
            <a href="#contact" className="btn-ghost">Évaluation gratuite</a>
          </div>
        </div>

        {/* Composition visuelle */}
        <div className="relative bg-surface overflow-hidden hidden lg:flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,#f3ede2_0%,transparent_60%)]" />
          {/* Maison en ligne fine */}
          <svg
            viewBox="0 0 400 400"
            className="relative w-[72%] max-w-[430px] text-black/70 animate-float"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            aria-hidden="true"
          >
            <path d="M60 210 L200 90 L340 210" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M90 185 V330 H310 V185" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M170 330 V250 H230 V330" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="115" y="235" width="34" height="40" rx="1" />
            <rect x="251" y="235" width="34" height="40" rx="1" />
            <path d="M115 255 h34 M132 235 v40 M251 255 h34 M268 235 v40" strokeWidth="0.7" />
            <path d="M255 120 v-35 h22 v54" strokeLinecap="round" />
            <path d="M186 250 v80 M214 250 v80" strokeWidth="0.5" />
            <circle cx="222" cy="292" r="2.4" fill="currentColor" stroke="none" />
            <path d="M40 330 H360" strokeLinecap="round" />
            <path d="M200 90 L200 70 M188 78 L200 66 L212 78" strokeWidth="0.6" strokeLinecap="round" />
          </svg>

          {/* Badge circulaire rotatif */}
          <div className="absolute bottom-12 left-12 w-[132px] h-[132px]">
            <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow" aria-hidden="true">
              <defs>
                <path id="circlePath" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-black/60" style={{ fontSize: '8.2px', letterSpacing: '2.4px' }}>
                <textPath href="#circlePath">GATINEAU · AYLMER · OUTAOUAIS · RE/MAX ·</textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif italic text-2xl text-accent">MS</span>
            </div>
          </div>
        </div>

        {/* Indicateur de défilement */}
        <a
          href="#stats"
          aria-label="Défiler vers le bas"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1.5 text-gray hover:text-black transition-colors"
        >
          <span className="text-2xs uppercase tracking-[0.2em]">Découvrir</span>
          <ArrowDown size={14} strokeWidth={1.5} className="animate-bounce" />
        </a>
      </section>

      {/* STATS */}
      <section id="stats" className="grid grid-cols-2 lg:grid-cols-4 border-b border-border">
        {[
          { value: 5, suffix: '+', label: "Années d'expérience" },
          { value: 100, suffix: '+', label: 'Transactions' },
          { value: 98, suffix: '%', label: 'Clients satisfaits' },
          { value: 1, prefix: '#', label: 'Gatineau-Aylmer' },
        ].map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 100}
            className="px-8 lg:px-10 py-12 border-r border-border last:border-r-0 [&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r max-lg:[&:nth-child(-n+2)]:border-b"
          >
            <div className="font-serif text-5xl font-normal mb-2 text-black">
              <StatCounter value={s.value} prefix={s.prefix ?? ''} suffix={s.suffix ?? ''} />
            </div>
            <div className="text-sm text-gray uppercase tracking-widest">{s.label}</div>
          </Reveal>
        ))}
      </section>

      {/* SERVICES */}
      <section id="services" className="section-pad py-24 border-b border-border">
        <Reveal>
          <div className="eyebrow mb-4">Services</div>
          <h2 className="section-title mb-14 max-w-[560px]">
            Un accompagnement complet, <em className="italic text-accent">de la première visite aux clés</em>
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <div className="group h-full bg-white border border-border p-9 card-hover relative overflow-hidden">
                <div className="absolute top-0 left-0 h-[2px] w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                <s.icon size={26} strokeWidth={1.3} className="text-accent mb-6" />
                <h3 className="font-serif text-2xl text-black mb-3">{s.title}</h3>
                <p className="text-md text-mid leading-[1.85]">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      {listings.length > 0 && (
        <section id="listings" className="section-pad py-24 border-b border-border bg-white">
          <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow mb-4">Propriétés en vedette</div>
              <h2 className="section-title">Découvrez les inscriptions <em className="italic text-accent">du moment</em></h2>
            </div>
            <a href="/listings" className="btn-ghost shrink-0">
              Tout voir <ArrowRight size={13} strokeWidth={1.8} />
            </a>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {listings.map((l: Listing, i: number) => (
              <Reveal key={l.id} delay={i * 120}>
                <ListingCard listing={l} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* PROCESSUS */}
      <section className="section-pad py-24 border-b border-border">
        <Reveal>
          <div className="eyebrow mb-4">Comment ça se passe</div>
          <h2 className="section-title mb-14 max-w-[520px]">
            Vendre votre propriété <em className="italic text-accent">en 4 étapes claires</em>
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="relative pt-6 border-t border-border group">
                <div className="absolute top-0 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                <div className="font-serif italic text-4xl text-accent/70 mb-4">{s.n}</div>
                <h3 className="font-serif text-xl text-black mb-2.5">{s.title}</h3>
                <p className="text-md text-mid leading-[1.8]">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* À PROPOS */}
      <section id="about" className="grid grid-cols-1 lg:grid-cols-2 border-b border-border bg-white">
        <div className="relative bg-surface min-h-[420px] lg:min-h-0 lg:border-r border-border overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_70%,#f3ede2_0%,transparent_65%)]" />
          <div className="relative text-center px-10">
            <div className="font-serif italic text-[110px] leading-none text-accent/25 select-none" aria-hidden="true">MS</div>
            <div className="font-serif text-3xl text-black -mt-8">Médéric Souccar</div>
            <div className="mt-2 text-xs uppercase tracking-[0.18em] text-gray">
              Courtier immobilier agréé · RE/MAX Vision
            </div>
          </div>
        </div>
        <div className="section-pad py-24">
          <Reveal>
            <div className="eyebrow mb-4">À propos</div>
            <h2 className="section-title mb-6">
              Votre allié sur le marché <em className="italic text-accent">de l&apos;Outaouais</em>
            </h2>
            <p className="text-lg text-mid leading-[1.85] mb-5 max-w-[520px]">
              Courtier immobilier agréé chez RE/MAX Vision, j&apos;accompagne acheteurs et
              vendeurs à Gatineau, Aylmer et partout dans l&apos;Outaouais. Plus de 100
              transactions m&apos;ont appris une chose : chaque projet immobilier est unique,
              et mérite une stratégie qui l&apos;est tout autant.
            </p>
            <p className="text-lg text-mid leading-[1.85] mb-10 max-w-[520px]">
              Mon approche est simple — écouter d&apos;abord, conseiller franchement,
              négocier fermement. Du café de la première rencontre à la poignée de main
              chez le notaire, vous savez toujours où en est votre dossier.
            </p>
          </Reveal>
          <div className="flex flex-col gap-7">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="flex gap-5">
                  <v.icon size={22} strokeWidth={1.3} className="text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-xl text-black mb-1">{v.title}</h3>
                    <p className="text-md text-mid leading-[1.8] max-w-[440px]">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-pad py-24 border-b border-border">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <Reveal>
            <div className="eyebrow mb-4">FAQ</div>
            <h2 className="section-title mb-5">Questions <em className="italic text-accent">fréquentes</em></h2>
            <p className="text-md text-mid leading-[1.85] max-w-[360px]">
              Vous ne trouvez pas votre réponse ? Écrivez-moi ou appelez-moi —
              ça me fera plaisir d&apos;en discuter, sans engagement.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="grid grid-cols-1 lg:grid-cols-2 bg-white">
        <div className="section-pad py-24 lg:border-r border-border">
          <Reveal>
            <div className="eyebrow mb-4">Me contacter</div>
            <h2 className="section-title mb-6">Parlons de <em className="italic text-accent">votre projet</em></h2>
            <p className="text-lg text-mid leading-[1.85] mb-10 max-w-[440px]">
              Que vous souhaitiez acheter, vendre ou simplement connaître la valeur
              de votre propriété, je réponds personnellement à chaque message —
              en moins de 24 heures.
            </p>
            <ul className="flex flex-col gap-5">
              <li>
                <a href="tel:+18197439192" className="flex items-center gap-4 group">
                  <span className="w-11 h-11 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:bg-accent-soft transition-colors">
                    <Phone size={16} strokeWidth={1.5} className="text-accent" />
                  </span>
                  <span>
                    <span className="block text-2xs uppercase tracking-[0.14em] text-gray">Téléphone</span>
                    <span className="text-md text-black group-hover:text-accent transition-colors">819-743-9192</span>
                  </span>
                </a>
              </li>
              <li>
                <a href="mailto:mederic@medericsouccar.com" className="flex items-center gap-4 group">
                  <span className="w-11 h-11 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:bg-accent-soft transition-colors">
                    <Mail size={16} strokeWidth={1.5} className="text-accent" />
                  </span>
                  <span>
                    <span className="block text-2xs uppercase tracking-[0.14em] text-gray">Courriel</span>
                    <span className="text-md text-black group-hover:text-accent transition-colors">mederic@medericsouccar.com</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-11 h-11 rounded-full border border-border flex items-center justify-center">
                  <MapPin size={16} strokeWidth={1.5} className="text-accent" />
                </span>
                <span>
                  <span className="block text-2xs uppercase tracking-[0.14em] text-gray">Secteurs desservis</span>
                  <span className="text-md text-black">Gatineau · Aylmer · Outaouais</span>
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
        <div className="section-pad py-24 bg-bg">
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
