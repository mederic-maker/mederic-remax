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
import BuyerCTA from '@/components/home/BuyerCTA'
import BuyerVideo from '@/components/home/BuyerVideo'
import SocialSection from '@/components/home/SocialSection'
import ReviewTicker from '@/components/home/ReviewTicker'
import { AMBIANCE, AREAS, HERO_PERSON, DRAFT, LISTINGS, PORTRAIT, REVIEWS, SALES, STATS, computeStats } from '@/lib/site-data'
import { Check, Mail, MapPin, Phone } from 'lucide-react'

const wrap = 'mx-auto w-full max-w-[1320px] px-6 md:px-10'

const STEPS = [
  { n: '01', when: 'Avant le lancement', title: 'Préparer', text: 'Le bon prix, fixé avec les ventes récentes du secteur et pensé pour les filtres de recherche Centris. Photos pro et contenu de mise en marché.' },
  { n: '02', when: 'Du jeudi au dimanche', title: 'Lancer', text: 'Mise en ligne le jeudi, juste avant la fin de semaine. Diffusion, publicité ciblée, porte-à-porte, puis visite libre le dimanche.' },
  { n: '03', when: 'Jours 1 à 30', title: 'Accélérer', text: 'Visites, rétroaction des visiteurs, compte rendu chaque semaine. Bilans aux jours 14 et 30, chiffres à l’appui.' },
  { n: '04', when: "De l'offre au notaire", title: 'Conclure', text: 'Chaque offre analysée avec vous, une négociation serrée, la période conditionnelle supervisée jusqu’à la signature.' },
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
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[linear-gradient(170deg,#1a1a1d,#0a0a0b)]">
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

  return (
    <>
      {/* ═════════════ HERO ═════════════ */}
      <section className="grain relative -mt-[76px] overflow-hidden pt-[76px]">
        <HeroCinema image={AMBIANCE.hero} imageMobile={AMBIANCE.heroMobile} video={AMBIANCE.heroVideo} />

        <div className={`mx-auto w-full max-w-[1480px] px-6 md:px-10 lg:pl-8 xl:pl-6 relative grid min-h-[calc(100svh-120px)] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-8`}>
          <div className="relative z-10 flex flex-col justify-center py-14 lg:py-20">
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

            <h1 className="mb-7 animate-fade-up font-serif text-[clamp(54px,6.6vw,108px)] font-normal leading-[0.92] tracking-[-0.025em] text-snow [animation-delay:100ms] [text-shadow:0_10px_60px_rgba(0,0,0,0.5)]">
              Des résultats
              <br />
              qui se <em className="text-brand-grad pr-3 font-light italic">chiffrent.</em>
            </h1>

            <p className="mb-10 max-w-[540px] animate-fade-up text-lg leading-[1.8] text-snow/85 [animation-delay:200ms] [text-shadow:0_2px_20px_rgba(0,0,0,0.6)]">
              Moi, c&apos;est Médéric. Vendre, acheter ou évaluer à Gatineau&nbsp;: vous traitez avec moi du
              début à la fin. Une stratégie claire, une négociation serrée, et des chiffres réels pour le
              prouver.
            </p>

            {/* Photo + chiffres (mobile) */}
            {HERO_PERSON && (
              <div className="relative -mx-6 -mt-4 mb-6 h-[440px] sm:h-[560px] lg:hidden">
                <Image
                  src={HERO_PERSON}
                  alt="Médéric Souccar, courtier immobilier RE/MAX Vision"
                  fill
                  sizes="100vw"
                  className="object-contain object-bottom [filter:drop-shadow(0_20px_40px_rgba(0,0,0,0.5))]"
                />
              </div>
            )}

            <div className="relative z-10 max-w-[680px] animate-fade-up [animation-delay:300ms]">
              <IntentPicker />
            </div>
          </div>

          {/* Photo + chiffres (ordinateur) */}
          <div className="relative hidden flex-col justify-end pt-8 lg:flex">
            {HERO_PERSON && (
              <div className="relative h-[clamp(560px,calc(100svh-170px),980px)] w-[112%] animate-fade-in">
                <Image
                  src={HERO_PERSON}
                  alt="Médéric Souccar, courtier immobilier RE/MAX Vision"
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 1px"
                  className="object-contain object-[85%_100%] [filter:drop-shadow(0_24px_48px_rgba(0,0,0,0.55))]"
                />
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
        <section id="ventes" className="relative overflow-hidden border-y border-white/10 bg-[linear-gradient(180deg,#141416_0%,#0a0a0b_100%)] py-20 md:py-28">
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
          {AMBIANCE.interiorVideo && (
            <video
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover"
              src={AMBIANCE.interiorVideo}
              poster={AMBIANCE.interior}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.95)_0%,rgba(10,10,11,0.55)_35%,rgba(10,10,11,0.6)_65%,rgba(10,10,11,0.97)_100%)]" />
        </div>
        <div className={`${wrap} relative py-28 md:py-40`}>
          <Reveal className="mx-auto max-w-[980px] text-center">
            <div className="eyebrow mb-6 justify-center">La méthode</div>
            <blockquote className="font-serif text-[clamp(38px,5.6vw,84px)] font-light leading-[1.02] tracking-[-0.01em] text-snow">
              Je ne mets pas votre propriété en vente.{' '}
              <em className="text-brand-grad pr-2 italic">Je la mets en marché.</em>
            </blockquote>
          </Reveal>
          <div className="relative mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
            <div aria-hidden className="absolute left-[12%] right-[12%] top-7 hidden h-[2px] bg-white/20 lg:block" />
            {STEPS.map((st, i) => (
              <Reveal key={st.n} delay={i * 110} className="relative">
                <div className="group flex h-full flex-col items-center text-center">
                  <span className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#2a2b2e] font-serif text-2xl text-snow ring-4 ring-black/20 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-110">
                    {i + 1}
                  </span>
                  <div className="glass-tint flex h-full w-full flex-col rounded-2xl p-6 text-left transition-transform duration-300 group-hover:-translate-y-1">
                    <span className="mb-3 self-start rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-snow/75">
                      {st.when}
                    </span>
                    <h3 className="mb-3 font-serif text-3xl text-snow">{st.title}</h3>
                    <p className="text-[15px] leading-[1.75] text-snow/90">{st.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════ QUI SUIS-JE ═════════════ */}
      <section id="about" className="relative overflow-hidden border-y border-white/10 bg-ink2/40 py-20 md:py-28">
        <div className={wrap}>
          <Reveal>
            <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-ash">
              <span className="h-px w-8 bg-white/30" />Qui suis-je
            </div>
            <h2 className="mb-14 max-w-[1100px] font-serif text-[clamp(40px,5.6vw,84px)] font-normal leading-[1.02] tracking-[-0.01em] text-snow md:mb-20">
              De la banque TD au courtier qui met{' '}
              <em className="font-light italic text-ash">votre maison en vedette.</em>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <Portrait className="aspect-[4/5] rounded-[28px] border border-white/10 bg-ink2" />
            </Reveal>

            <div>
              <Reveal>
                <p className="mb-6 text-lg leading-[1.85] text-snow/80">
                  Je viens de Gatineau. Avant l&apos;immobilier, j&apos;ai travaillé{' '}
                  <strong className="font-semibold text-snow">en banque chez TD Canada Trust</strong>, puis en{' '}
                  <strong className="font-semibold text-snow">location résidentielle</strong>. J&apos;y ai appris à lire
                  un dossier de financement et à comprendre ce que les acheteurs d&apos;ici recherchent vraiment.
                </p>
                <p className="mb-6 text-lg leading-[1.85] text-snow/80">
                  Aujourd&apos;hui, je suis courtier immobilier résidentiel chez{' '}
                  <strong className="font-semibold text-snow">RE/MAX Vision</strong>, avec deux AEC en courtage
                  résidentiel et commercial. En 2026, j&apos;ai conclu{' '}
                  <strong className="font-semibold text-snow">plus de 7 M$ en ventes</strong>.
                </p>
                <p className="mb-10 text-lg leading-[1.85] text-snow/80">
                  Je présente mes propriétés en vidéo sur mes réseaux, qui ont fait{' '}
                  <strong className="font-semibold text-snow">500 000+ vues en 90 jours</strong>, pour qu&apos;elles
                  soient vues bien au-delà de Centris. Et vous traitez avec moi du début à la fin&nbsp;: pas
                  d&apos;adjoint, pas de message sans réponse, des décisions chiffres à l&apos;appui.
                </p>
              </Reveal>
              <Reveal>
                <ul className="border-t border-white/10">
                  {[
                    '7 M$+ en ventes réalisées en 2026',
                    'Courtier immobilier résidentiel chez RE/MAX Vision, à Gatineau',
                    'Ancien de TD Canada Trust : le financement, je connais',
                    'Deux AEC : courtage résidentiel et courtage commercial',
                    '500 000+ vues sur mes réseaux en 90 jours',
                    `Note de ${String(STATS.googleRating ?? '').replace('.', ',')} sur Google (${STATS.googleCount} avis)`,
                    'Protection RE/MAX Tranquilli-T incluse pour chaque client',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-4 border-b border-white/10 py-4 text-md text-snow/90">
                      <Check size={18} strokeWidth={2.2} className="mt-0.5 shrink-0 text-ash" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      {/* ═════════════ ACHETEURS ═════════════ */}
      <section id="acheteurs" className="relative overflow-hidden border-b border-white/10 py-20 md:py-28">
        <div className={`${wrap} grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20`}>
          <Reveal>
            <div className="eyebrow mb-5">Acheteurs</div>
            <h2 className="mb-7 font-serif text-[clamp(38px,5vw,72px)] font-normal leading-[1.02] tracking-[-0.01em] text-snow">
              Acheter en 2027&nbsp;?
              <em className="block font-light italic text-ash [text-wrap:balance]">Ayez quelqu&apos;un de votre bord.</em>
            </h2>
            <p className="mb-10 max-w-[560px] text-lg leading-[1.85] text-snow/80">
              Le courtier sur la pancarte travaille pour le vendeur. Moi, je négocie pour vous&nbsp;: le prix, les
              conditions, l&apos;inspection. Et si ce n&apos;est pas la bonne maison, je vous le dis.
            </p>
            <BuyerCTA />
          </Reveal>
          <Reveal>
            <BuyerVideo
              src="/videos/acheteurs-2027.mp4"
              poster="/videos/acheteurs-2027.jpg"
              label="Acheter en 2027, avec Médéric Souccar"
            />
          </Reveal>
        </div>
      </section>
      {/* ═════════════ RÉSEAUX SOCIAUX ═════════════ */}
      <section id="reseaux" className="relative overflow-hidden py-20 md:py-28">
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
          {AMBIANCE.aerialVideo && (
            <video
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover opacity-40"
              src={AMBIANCE.aerialVideo}
              poster={AMBIANCE.aerial}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0a0b_0%,rgba(10,10,11,0.7)_40%,rgba(18,18,20,0.85)_100%)]" />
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
