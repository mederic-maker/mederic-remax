import Image from 'next/image'
import ContactForm from '@/components/ContactForm'
import Reveal from '@/components/Reveal'
import Faq from '@/components/Faq'
import BigNumber, { type NumberFormat } from '@/components/home/BigNumber'
import SalesBoard from '@/components/home/SalesBoard'
import IntentPicker from '@/components/home/IntentPicker'
import Todo from '@/components/home/Todo'
import HeroBackdrop from '@/components/home/HeroBackdrop'
import ListingsGrid from '@/components/home/ListingsGrid'
import SocialSection from '@/components/home/SocialSection'
import ReviewTicker, { GoogleG, Stars } from '@/components/home/ReviewTicker'
import { AREAS, DRAFT, HERO_IMAGES, LISTINGS, PORTRAIT, REVIEWS, SALES, STATS, computeStats } from '@/lib/site-data'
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
  const showReviews = REVIEWS.length > 0 || DRAFT
  const googleTile = STATS.googleRating != null

  return (
    <>
      {/* ═════════════ HERO ═════════════ */}
      <section className="grain relative -mt-[76px] overflow-hidden pt-[76px]">
        <HeroBackdrop images={HERO_IMAGES} />

        <div className={`${wrap} relative grid min-h-[calc(100svh-150px)] grid-cols-1 items-center gap-14 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-16`}>
          <div>
            <div className="pill mb-8 animate-fade-up">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson-bright opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-crimson-bright" />
              </span>
              Courtier immobilier résidentiel · RE/MAX Vision
            </div>

            <h1 className="mb-7 animate-fade-up font-serif text-[clamp(50px,7vw,104px)] font-normal leading-[0.95] tracking-[-0.02em] text-snow [animation-delay:100ms]">
              Des résultats
              <br />
              qui se <em className="text-brand-grad pr-3 font-light italic">chiffrent.</em>
            </h1>

            <p className="mb-10 max-w-[540px] animate-fade-up text-lg leading-[1.8] text-fog [animation-delay:200ms]">
              Moi, c&apos;est Médéric. Vendre, acheter ou évaluer à Gatineau&nbsp;: vous traitez avec moi du
              début à la fin. Une stratégie claire, des conseils francs, une négociation serrée. Et des
              chiffres réels pour le prouver.
            </p>

            <div className="max-w-[640px] animate-fade-up [animation-delay:300ms]">
              <IntentPicker />
            </div>
          </div>

          {/* Portrait + cartes flottantes */}
          <div className="relative mx-auto w-full max-w-[440px] animate-fade-in [animation-delay:200ms] lg:max-w-none">
            <div className="relative rounded-[34px] bg-gradient-to-br from-navy-bright/70 via-white/10 to-crimson/70 p-px shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
              <Portrait priority className="aspect-[4/5] rounded-[33px] bg-ink2" />
            </div>

            {googleTile && (
              <a
                href={STATS.googleUrl ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="glass absolute -left-4 top-10 flex animate-float items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:border-white/25 sm:-left-12"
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
              <div className="glass absolute -right-3 bottom-24 animate-float-slow rounded-2xl px-5 py-4 sm:-right-10">
                <div className="mb-1 text-2xs uppercase tracking-[0.14em] text-crimson-soft">
                  {STATS.volumeYear ? `Ventes ${STATS.volumeYear}` : 'Volume conclu'}
                </div>
                <div className="font-serif text-4xl leading-none text-snow">
                  {(stats.volume / 1_000_000).toLocaleString('fr-CA', { maximumFractionDigits: 1 })}&nbsp;M$
                  {STATS.volume != null ? '+' : ''}
                </div>
                {latest && (
                  <div className="mt-1 text-xs text-fog">
                    Dernière : {latest.address ?? latest.area}
                  </div>
                )}
              </div>
            )}

            <div className="glass absolute -bottom-6 left-6 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
              <Image src="/brand/monogramme-blanc.png" alt="" width={40} height={36} className="h-8 w-auto" />
              <span>
                <span className="block text-md text-snow">Médéric Souccar</span>
                <span className="block text-2xs uppercase tracking-[0.16em] text-ash">RE/MAX Vision · Gatineau</span>
              </span>
            </div>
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
        <section id="inscriptions" className="relative py-24 md:py-32">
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

      {/* ═════════════ VENTES RÉELLES ═════════════ */}
      {showSales && (
        <section id="ventes" className="relative border-y border-white/10 bg-[linear-gradient(180deg,#070d1f_0%,#05070c_100%)] py-24 md:py-32">
          <div className={wrap}>
            <Reveal className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="eyebrow mb-5">Résultats</div>
                <h2 className="font-serif text-[clamp(38px,5vw,72px)] font-normal leading-[1.02] tracking-[-0.01em] text-snow">
                  Les vrais chiffres.
                  <br />
                  <em className="font-light italic text-ash">Pas des promesses.</em>
                </h2>
              </div>
              <div className="lg:pb-3">
                <p className="text-lg leading-[1.8] text-fog">
                  Une sélection de transactions conclues, chacune à sa vraie adresse. Vendues pour mes
                  vendeurs, achetées pour mes acheteurs.
                </p>
                {stats.saleToListPct != null && (
                  <p className="mt-4 text-md text-snow">
                    En moyenne, mes vendeurs obtiennent{' '}
                    <span className="text-crimson-soft">{stats.saleToListPct.toLocaleString('fr-CA')}&nbsp;%</span> du
                    prix demandé.
                  </p>
                )}
              </div>
            </Reveal>
            <SalesBoard sales={SALES} draft={DRAFT} />
          </div>
        </section>
      )}

      {/* ═════════════ QUI SUIS-JE ═════════════ */}
      <section id="about" className="relative overflow-hidden border-y border-white/10 bg-ink2/40 py-24 md:py-32">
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
              <p className="mb-8 max-w-[580px] text-lg leading-[1.85] text-fog">
                Deux AEC en courtage résidentiel et commercial, une présence forte sur les réseaux sociaux,
                et un plan concret pour chaque propriété.
              </p>
              <blockquote className="mb-12 max-w-[580px] border-l-2 border-crimson-bright pl-5 font-serif text-2xl italic leading-snug text-snow">
                « Je ne mets pas votre propriété en vente. Je la mets en marché. »
              </blockquote>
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

      {/* ═════════════ MÉTHODE ═════════════ */}
      <section id="methode" className="py-24 md:py-32">
        <div className={wrap}>
          <Reveal>
            <div className="eyebrow mb-5">La méthode</div>
            <h2 className="mb-16 max-w-[720px] font-serif text-[clamp(34px,4vw,56px)] font-normal leading-[1.08] text-snow">
              Quatre phases. <em className="font-light italic text-ash">Zéro improvisation.</em>
            </h2>
          </Reveal>
          <div className="relative grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div aria-hidden className="absolute left-0 right-0 top-[38px] hidden h-px bg-gradient-to-r from-navy-bright/70 via-crimson/50 to-transparent lg:block" />
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div className="group relative h-full">
                  <div className="relative z-10 mb-6 flex h-[76px] w-[76px] items-center justify-center rounded-full border border-white/10 bg-ink font-serif text-3xl italic text-snow transition-colors group-hover:border-crimson-bright group-hover:bg-crimson/20">
                    {s.n}
                  </div>
                  <div className="mb-1 text-2xs uppercase tracking-[0.14em] text-crimson-soft">{s.when}</div>
                  <h3 className="mb-3 font-serif text-2xl text-snow">{s.title}</h3>
                  <p className="text-md leading-[1.8] text-fog">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════ TÉMOIGNAGES ═════════════ */}
      {showReviews && (
        <section id="avis" className="border-y border-white/10 bg-ink2/40 py-24 md:py-32">
          <div className={wrap}>
            <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-8">
              <div>
                <div className="eyebrow mb-5">Témoignages</div>
                <h2 className="font-serif text-[clamp(34px,4vw,56px)] font-normal leading-[1.08] text-snow">
                  Ce que mes clients <em className="font-light italic text-ash">en disent.</em>
                </h2>
              </div>
              {STATS.googleRating != null ? (
                <a
                  href={STATS.googleUrl ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass flex items-center gap-4 rounded-2xl px-5 py-4 transition-colors hover:border-white/25"
                >
                  <span className="font-serif text-4xl text-snow">{STATS.googleRating.toLocaleString('fr-CA')}</span>
                  <span>
                    <Stars n={STATS.googleRating} />
                    <span className="mt-1 block text-xs text-ash">
                      {STATS.googleCount ? `${STATS.googleCount} avis Google` : 'Avis Google'} →
                    </span>
                  </span>
                </a>
              ) : (
                <Todo>note Google</Todo>
              )}
            </Reveal>

            {REVIEWS.length > 0 ? (
              <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
                {REVIEWS.map((r, i) => (
                  <Reveal key={i} delay={(i % 3) * 100} className="break-inside-avoid">
                    <figure className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition-colors hover:border-navy-bright/40">
                      <Stars n={r.rating} />
                      <blockquote className="mt-5 font-serif text-xl leading-[1.5] text-snow">« {r.text} »</blockquote>
                      <figcaption className="mt-6 flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-navy to-crimson-deep text-sm text-white">
                          {r.name.charAt(0)}
                        </span>
                        <span>
                          <span className="block text-md text-snow">{r.name}</span>
                          {r.context && <span className="block text-xs text-ash">{r.context}</span>}
                        </span>
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex h-[220px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-crimson/40 bg-crimson/[0.03]">
                    <Stars />
                    <Todo>REVIEWS</Todo>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ═════════════ RÉSEAUX SOCIAUX ═════════════ */}
      <section id="reseaux" className="relative overflow-hidden py-24 md:py-32">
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

      {/* ═════════════ FAQ ═════════════ */}
      <section id="faq" className="py-24 md:py-32">
        <div className={`${wrap} grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
          <Reveal>
            <div className="eyebrow mb-5">FAQ</div>
            <h2 className="mb-5 font-serif text-[clamp(34px,4vw,56px)] font-normal leading-[1.08] text-snow">
              Questions <em className="font-light italic text-ash">fréquentes.</em>
            </h2>
            <p className="max-w-[360px] text-md leading-[1.85] text-fog">
              Pas trouvé votre réponse&nbsp;? Appelez-moi ou écrivez-moi, sans engagement.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* ═════════════ CONTACT ═════════════ */}
      <section id="contact" className="grain relative overflow-hidden border-t border-white/10 py-24 md:py-32">
        <div aria-hidden className="pointer-events-none absolute -bottom-60 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-navy-bright/[0.14] blur-[150px]" />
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
    </>
  )
}
