import Image from 'next/image'
import ContactForm from '@/components/ContactForm'
import Reveal from '@/components/Reveal'
import Faq from '@/components/Faq'
import BigNumber, { type NumberFormat } from '@/components/home/BigNumber'
import SalesMarquee from '@/components/home/SalesMarquee'
import IntentPicker from '@/components/home/IntentPicker'
import Todo from '@/components/home/Todo'
import HeroCinema from '@/components/home/HeroCinema'
import ListingsGrid from '@/components/home/ListingsGrid'
import SocialSection from '@/components/home/SocialSection'
import ReviewTicker, { GoogleG, Stars } from '@/components/home/ReviewTicker'
import { AMBIANCE, AREAS, HERO_PERSON, DRAFT, LISTINGS, PORTRAIT, REVIEWS, SALES, STATS, computeStats } from '@/lib/site-data'
import { Clock, Handshake, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'

const wrap = 'mx-auto w-full max-w-[1320px] px-6 md:px-10'

const STEPS = [
  { n: '01', when: 'Avant le lancement', title: 'Préparer', text: 'Le bon prix, fixé avec les ventes récentes du secteur et pensé pour les filtres de recherche Centris. Photos pro et contenu de mise en marché.' },
  { n: '02', when: 'Du jeudi au dimanche', title: 'Lancer', text: 'Mise en ligne le jeudi, juste avant la fin de semaine. Diffusion, publicité ciblée, porte-à-porte, puis visite libre le dimanche.' },
  { n: '03', when: 'Jours 1 à 30', title: 'Accélérer', text: 'Visites, rétroaction des visiteurs, compte rendu chaque semaine. Bilans aux jours 14 et 30, chiffres à l’appui.' },
  { n: '04', when: "De l'offre au notaire", title: 'Conclure', text: 'Chaque offre analysée avec vous, une négociation serrée, la période conditionnelle supervisée jusqu’à la signature.' },
]

const VALUES = [
  { icon: Clock, title: 'Une réponse le jour même', text: 'Vous me joignez directement. Et pendant la mise en marché, un compte rendu chaque semaine.' },
  { icon: ShieldCheck, title: 'Tranquilli-T, à mes frais', text: 'La protection RE/MAX Tranquilli-T est incluse pour chaque client : délai, désistement et assistance juridique.' },
  { icon: Handshake, title: 'Chaque offre analysée avec vous', text: 'Prix, financement, conditions, délais : on regarde tout ensemble, puis je négocie fermement.' },
]

function Portrait({ className = '', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {PORTRAIT ? (
        <Image
          src={PORTRAIT}
          alt="Médéric Souccar, courtier immobilier RE/MAX Vision à Gatineau"
          fill
          priority={priority}
          className="object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 45vw"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[linear-gradient(170deg,#0d1424,#05070c)]">
          <Todo>PORTRAIT</Todo>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
    </div>
  )
}

export default function HomePage() {
  const stats = computeStats()
  const latest = SALES[0]

  const tiles: { label: string; value: number | null; format: NumberFormat; suffix?: string; todo: string }[] = [
    {
      label: STATS.volumeYear ? `en ventes réalisées en ${STATS.volumeYear}` : 'en transactions conclues',
      value: stats.volume,
      format: 'money-compact',
      suffix: STATS.volume != null ? '+' : '',
      todo: 'volume vendu',
    },
    { label: 'transactions conclues', value: stats.transactions, format: 'int', todo: 'transactions' },
    {
      label: `vues sur mes réseaux${STATS.socialViewsPeriod ? ` ${STATS.socialViewsPeriod}` : ''}`,
      value: STATS.socialViews,
      format: 'int',
      suffix: '+',
      todo: 'vues réseaux',
    },
    {
      label: STATS.googleCount ? `sur Google · ${STATS.googleCount} avis` : 'note moyenne sur Google',
      value: STATS.googleRating,
      format: 'decimal1',
      suffix: ' ★',
      todo: 'note Google',
    },
    { label: 'AEC en courtage résidentiel et commercial', value: STATS.aec, format: 'int', todo: 'formation' },
    { label: 'jours en moyenne pour vendre', value: stats.avgDays, format: 'int', todo: 'délai moyen' },
  ]
  const shownTiles = (DRAFT ? tiles : tiles.filter((t) => t.value != null)).slice(0, 4)
  const showSales = SALES.length > 0 || DRAFT
  const googleTile = STATS.googleRating != null

  return (
    <>
      {/* ═════════════ HERO ═════════════ */}
      <section className="grain relative -mt-[76px] overflow-hidden pt-[76px]">
        <HeroCinema image={AMBIANCE.hero} imageMobile={AMBIANCE.heroMobile} video={AMBIANCE.heroVideo} />

        {/* Médéric dans le décor (ordinateur) */}
        {HERO_PERSON && (
          <div aria-hidden className="pointer-events-none absolute bottom-0 left-[44%] hidden h-[min(97%,1040px)] w-[min(40vw,780px)] animate-fade-in lg:block">
            <Image
              src={HERO_PERSON}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 1px"
              className="object-contain object-bottom [filter:drop-shadow(0_24px_48px_rgba(0,0,0,0.5))]"
            />
          </div>
        )}

        <div className={`${wrap} relative flex min-h-[calc(100svh-120px)] flex-col justify-center py-14 lg:py-20`}>
          <div className="relative z-10 max-w-[720px] lg:max-w-[46%]">
            <div className="mb-8 flex animate-fade-up items-center gap-4">
              <Image
                src="/brand/remax-vision-blanc.png"
                alt="RE/MAX Vision, agence immobilière"
                width={900}
                height={550}
                priority
                className="h-[58px] w-auto sm:h-[68px] [filter:drop-shadow(0_4px_16px_rgba(0,0,0,0.45))]"
              />
              <span className="h-12 w-px bg-white/25" />
              <span className="text-xs uppercase leading-relaxed tracking-[0.14em] text-snow/90">
                Courtier immobilier
                <br />
                résidentiel
              </span>
            </div>

            <h1 className="mb-7 animate-fade-up font-serif text-[clamp(54px,7vw,112px)] font-normal leading-[0.92] tracking-[-0.025em] text-snow [animation-delay:100ms] [text-shadow:0_10px_60px_rgba(0,0,0,0.5)]">
              Des résultats
              <br />
              qui se <em className="text-brand-grad pr-3 font-light italic">chiffrent.</em>
            </h1>

            <p className="mb-10 max-w-[540px] animate-fade-up text-lg leading-[1.8] text-fog [animation-delay:200ms]">
              Moi, c&apos;est Médéric. Vendre, acheter ou évaluer à Gatineau&nbsp;: vous traitez avec moi du
              début à la fin. Une stratégie claire, une négociation serrée, et des chiffres réels pour le
              prouver.
            </p>

            {HERO_PERSON && (
              <div className="relative -mx-6 -mt-2 h-[480px] sm:h-[580px] lg:hidden">
                <Image
                  src={HERO_PERSON}
                  alt="Médéric Souccar, courtier immobilier RE/MAX Vision"
                  fill
                  sizes="100vw"
                  className="object-contain object-bottom [filter:drop-shadow(0_20px_40px_rgba(0,0,0,0.5))]"
                />
              </div>
            )}

            <div className="relative z-10 -mt-32 max-w-[640px] animate-fade-up [animation-delay:300ms] max-lg:[&>.glass]:bg-[rgba(8,10,18,0.88)] lg:mt-0">
              <IntentPicker />
            </div>
          </div>

          {/* Cartes flottantes */}
          <div className="mt-10 hidden gap-3 animate-fade-in [animation-delay:500ms] z-10 lg:absolute lg:flex lg:right-10 lg:top-24 lg:mt-0 lg:w-[260px] lg:flex-col">
            {googleTile && (
              <a
                href={STATS.googleUrl ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:border-white/25 lg:animate-float-slow"
              >
                <GoogleG size={26} />
                <span>
                  <span className="flex items-center gap-2">
                    <span className="font-serif text-3xl leading-none text-snow">{STATS.googleRating!.toLocaleString('fr-CA')}</span>
                    <Stars n={STATS.googleRating!} size={12} />
                  </span>
                  <span className="text-2xs uppercase tracking-[0.12em] text-ash">{STATS.googleCount} avis Google</span>
                </span>
              </a>
            )}
            {stats.volume != null && (
              <div className="glass rounded-2xl px-5 py-4 lg:animate-float">
                <div className="mb-1 text-2xs uppercase tracking-[0.14em] text-crimson-soft">
                  {STATS.volumeYear ? `Ventes ${STATS.volumeYear}` : 'Volume conclu'}
                </div>
                <div className="font-serif text-4xl leading-none text-snow">
                  {(stats.volume / 1_000_000).toLocaleString('fr-CA', { maximumFractionDigits: 1 })}&nbsp;M$
                  {STATS.volume != null ? '+' : ''}
                </div>
                {latest && <div className="mt-1 text-xs text-fog">Dernière : {latest.address ?? latest.area}</div>}
              </div>
            )}
          </div>
        </div>

        {/* Avis Google qui défilent */}
        <div className="relative">
          <ReviewTicker reviews={REVIEWS} rating={STATS.googleRating} count={STATS.googleCount} url={STATS.googleUrl} />
        </div>
      </section>

      {/* ═════════════ CHIFFRES ═════════════ */}
      {shownTiles.length > 0 && (
        <section id="chiffres" className="relative border-y border-white/10 bg-ink2/60">
          <div
            className={`${wrap} grid grid-cols-2 lg:[grid-template-columns:var(--cols)]`}
            style={{ '--cols': `repeat(${shownTiles.length}, minmax(0, 1fr))` } as React.CSSProperties}
          >
            {shownTiles.map((t, i) => (
              <Reveal
                key={t.todo}
                delay={i * 90}
                className="border-white/10 py-10 pr-6 max-lg:[&:nth-child(-n+2)]:border-b lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"
              >
                <div className="mb-2 font-serif text-[clamp(38px,4.4vw,60px)] leading-none text-snow">
                  {t.value != null ? (
                    <BigNumber value={t.value} format={t.format} suffix={t.suffix} />
                  ) : (
                    <span className="text-white/20">—</span>
                  )}
                </div>
                <div className="text-sm text-ash">{t.label}</div>
                {t.value == null && <Todo className="mt-3">{t.todo}</Todo>}
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Bandeau des secteurs */}
      <div className="mask-fade-x overflow-hidden border-b border-white/10 py-6" aria-hidden>
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...AREAS, ...AREAS].map((a, i) => (
            <span key={i} className="flex items-center gap-12 font-serif text-3xl italic text-white/25">
              {a} <span className="h-1.5 w-1.5 rounded-full bg-crimson-bright/70" />
            </span>
          ))}
        </div>
      </div>

      {/* ═════════════ INSCRIPTIONS ═════════════ */}
      {LISTINGS.length > 0 && (
        <section id="inscriptions" className="relative py-20 md:py-28">
          <div aria-hidden className="pointer-events-none absolute right-0 top-20 h-[480px] w-[480px] rounded-full bg-navy-bright/[0.08] blur-[140px]" />
          <div className={`${wrap} relative`}>
            <Reveal className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="eyebrow mb-5">Mes inscriptions</div>
                <h2 className="font-serif text-[clamp(38px,5vw,72px)] font-normal leading-[1.02] tracking-[-0.01em] text-snow">
                  Sur le marché
                  <br />
                  <em className="font-light italic text-ash">en ce moment.</em>
                </h2>
              </div>
              <p className="text-lg leading-[1.8] text-fog lg:pb-3">
                À vendre ou à louer, de Papineauville à Aylmer. Cliquez sur une propriété pour voir sa fiche
                complète sur RE/MAX Québec, ou demandez une visite en un clic.
              </p>
            </Reveal>
            <Reveal>
              <ListingsGrid listings={LISTINGS} />
            </Reveal>
          </div>
        </section>
      )}
      {/* ═════════════ RÉSULTATS ═════════════ */}
      {showSales && (
        <section id="ventes" className="relative overflow-hidden border-y border-white/10 bg-[linear-gradient(180deg,#070d1f_0%,#05070c_100%)] py-20 md:py-28">
          <div className={wrap}>
            <Reveal className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="eyebrow mb-5">Résultats</div>
                <h2 className="font-serif text-[clamp(38px,5vw,72px)] font-normal leading-[1.02] tracking-[-0.01em] text-snow">
                  Vendues. Achetées.
                  <br />
                  <em className="text-brand-grad pr-3 font-light italic">Conclues.</em>
                </h2>
              </div>
              <p className="text-lg leading-[1.8] text-fog lg:pb-3">
                {stats.transactions ?? SALES.length} transactions récentes, de Gatineau à Val-des-Monts, pour mes vendeurs
                comme pour mes acheteurs.
              </p>
            </Reveal>
          </div>
          <Reveal>
            <SalesMarquee sales={SALES} />
          </Reveal>
        </section>
      )}

      {/* ═════════════ INTERLUDE + MÉTHODE ═════════════ */}
      <section id="methode" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src={AMBIANCE.interior} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,12,0.95)_0%,rgba(5,7,12,0.55)_35%,rgba(5,7,12,0.6)_65%,rgba(5,7,12,0.97)_100%)]" />
        </div>
        <div className={`${wrap} relative py-28 md:py-40`}>
          <Reveal className="mx-auto max-w-[980px] text-center">
            <div className="eyebrow mb-6 justify-center">La méthode</div>
            <blockquote className="font-serif text-[clamp(38px,5.6vw,84px)] font-light leading-[1.02] tracking-[-0.01em] text-snow">
              Je ne mets pas votre propriété en vente.{' '}
              <em className="text-brand-grad pr-2 italic">Je la mets en marché.</em>
            </blockquote>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
            {STEPS.map((st, i) => (
              <Reveal key={st.n} delay={i * 110}>
                <div className="glass group h-full rounded-2xl p-5 transition-colors hover:border-crimson-bright/60 sm:p-6">
                  <div className="mb-4 flex items-baseline justify-between gap-3">
                    <span className="font-serif text-3xl italic text-crimson-soft">{st.n}</span>
                    <span className="text-right text-[10px] uppercase tracking-[0.14em] text-ash">{st.when}</span>
                  </div>
                  <h3 className="mb-2 font-serif text-2xl text-snow">{st.title}</h3>
                  <p className="text-sm leading-[1.7] text-fog">{st.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════ QUI SUIS-JE ═════════════ */}
      <section id="about" className="relative overflow-hidden border-y border-white/10 bg-ink2/40 py-20 md:py-28">
        <div className={`${wrap} grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20`}>
          <Reveal>
            <div className="relative">
              <Portrait className="aspect-[4/5] rounded-[28px] border border-white/10 bg-ink2" />
              <div className="glass absolute -bottom-6 right-6 rounded-2xl px-5 py-4">
                <div className="font-serif text-2xl text-snow">Médéric Souccar</div>
                <div className="text-2xs uppercase tracking-[0.16em] text-crimson-soft">Courtier immobilier · RE/MAX Vision</div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="eyebrow mb-5">Qui suis-je</div>
              <h2 className="mb-7 font-serif text-[clamp(34px,4vw,56px)] font-normal leading-[1.08] text-snow">
                Un seul interlocuteur, <em className="font-light italic text-ash">du premier café aux clés.</em>
              </h2>
              <p className="mb-5 max-w-[580px] text-lg leading-[1.85] text-fog">
                Originaire de Gatineau, je suis passé par la banque (TD Canada Trust) et la location
                résidentielle avant de devenir courtier chez RE/MAX Vision. Je connais les acheteurs
                d&apos;ici&nbsp;: ce qu&apos;ils cherchent et comment ils financent leur achat.
              </p>
              <p className="mb-10 max-w-[580px] text-lg leading-[1.85] text-fog">
                Deux AEC en courtage résidentiel et commercial, une présence forte sur les réseaux sociaux,
                et un plan concret pour chaque propriété.
              </p>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={i * 100}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-navy-bright/50">
                    <v.icon size={20} strokeWidth={1.4} className="mb-4 text-crimson-bright" />
                    <h3 className="mb-2 text-md font-medium text-snow">{v.title}</h3>
                    <p className="text-sm leading-[1.7] text-fog">{v.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ═════════════ RÉSEAUX SOCIAUX ═════════════ */}
      <section id="reseaux" className="relative overflow-hidden py-20 md:py-28">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-crimson/[0.08] blur-[150px]" />
        <div className={`${wrap} relative`}>
          <Reveal className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="eyebrow mb-5">Réseaux sociaux</div>
              <h2 className="font-serif text-[clamp(38px,5vw,72px)] font-normal leading-[1.02] tracking-[-0.01em] text-snow">
                Suivez le marché
                <br />
                <em className="font-light italic text-ash">avec moi.</em>
              </h2>
            </div>
            <p className="text-lg leading-[1.8] text-fog lg:pb-3">
              Nouvelles inscriptions, visites vidéo, ventes conclues et conseils pour acheter ou vendre à
              Gatineau.{STATS.socialViews ? (
                <>
                  {' '}<span className="text-snow">{STATS.socialViews.toLocaleString('fr-CA')}+ vues</span> sur mes réseaux{' '}
                  {STATS.socialViewsPeriod}.
                </>
              ) : null}
            </p>
          </Reveal>
          <Reveal>
            <SocialSection />
          </Reveal>
        </div>
      </section>
      {/* ═════════════ CONTACT ═════════════ */}
      <section id="contact" className="grain relative overflow-hidden border-t border-white/10 py-24 md:py-32">
        <div aria-hidden className="absolute inset-0">
          <Image src={AMBIANCE.aerial} alt="" fill sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#05070c_0%,rgba(5,7,12,0.7)_40%,rgba(7,15,36,0.85)_100%)]" />
        </div>
        <div className={`${wrap} relative grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20`}>
          <Reveal>
            <div className="eyebrow mb-5">Me contacter</div>
            <h2 className="mb-7 font-serif text-[clamp(42px,5.4vw,80px)] font-normal leading-[1] tracking-[-0.01em] text-snow">
              Prêt à passer
              <br />
              <em className="text-brand-grad pr-3 font-light italic">à l&apos;action&nbsp;?</em>
            </h2>
            <p className="mb-10 max-w-[460px] text-lg leading-[1.85] text-fog">
              Vendre, acheter ou simplement connaître la valeur de votre propriété&nbsp;: je réponds
              personnellement à chaque message, le jour même.
            </p>
            <ul className="flex flex-col gap-4">
              {[
                { icon: Phone, label: 'Téléphone', value: '819 743-9192', href: 'tel:+18197439192' },
                { icon: Mail, label: 'Courriel', value: 'mederic@medericsouccar.com', href: 'mailto:mederic@medericsouccar.com' },
                { icon: MapPin, label: 'Bureau', value: '225, boul. de la Gappe, unité 102, Gatineau', href: null },
              ].map((c) => {
                const inner = (
                  <>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-colors group-hover:border-crimson-bright group-hover:bg-crimson/15">
                      <c.icon size={17} strokeWidth={1.5} className="text-crimson-bright" />
                    </span>
                    <span>
                      <span className="block text-2xs uppercase tracking-[0.14em] text-ash">{c.label}</span>
                      <span className="text-md text-snow">{c.value}</span>
                    </span>
                  </>
                )
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} className="group flex items-center gap-4">
                        {inner}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-4">{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="glass rounded-3xl p-6 sm:p-9">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
      {/* ═════════════ FAQ ═════════════ */}
      <section id="faq" className="border-t border-white/10 py-20 md:py-24">
        <div className={`${wrap} grid grid-cols-1 gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
          <Reveal>
            <div className="eyebrow mb-5">FAQ</div>
            <h2 className="font-serif text-[clamp(30px,3.4vw,46px)] font-normal leading-[1.08] text-snow">
              Questions <em className="font-light italic text-ash">fréquentes.</em>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <Faq />
          </Reveal>
        </div>
      </section>
    </>
  )
}
