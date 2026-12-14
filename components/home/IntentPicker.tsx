'use client'
import { ArrowUpRight, Home, KeyRound, LineChart } from 'lucide-react'

const INTENTS = [
  {
    icon: LineChart,
    title: 'Évaluer ma maison',
    sub: 'Gratuit, sans engagement',
    message: "Bonjour Médéric, j'aimerais connaître la valeur de ma propriété. Adresse : ",
  },
  {
    icon: KeyRound,
    title: 'Vendre',
    sub: 'Stratégie et mise en marché',
    message: "Bonjour Médéric, je pense vendre ma propriété et j'aimerais en discuter. ",
  },
  {
    icon: Home,
    title: 'Acheter',
    sub: 'Trouver la bonne propriété',
    message: "Bonjour Médéric, je cherche à acheter. Secteur, budget et critères : ",
  },
]

export function goToContact(message?: string) {
  if (message) window.dispatchEvent(new CustomEvent('contact-intent', { detail: message }))
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}

/** Carte « Par quoi on commence ? » du haut de page (pleine, non transparente). */
export default function IntentPicker() {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-ink2 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.85)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-5 sm:px-8">
        <div className="font-serif text-[28px] leading-tight text-snow sm:text-[34px]">Par quoi on commence&nbsp;?</div>
        <span className="flex items-center gap-2 rounded-full bg-white/[0.07] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-snow/90">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Réponse le jour même
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 sm:divide-x sm:divide-white/10">
        {INTENTS.map((it, i) => (
          <button
            key={it.title}
            onClick={() => goToContact(it.message)}
            className={`group relative flex items-center gap-4 px-6 py-5 text-left transition-colors duration-300 hover:bg-crimson/[0.14] sm:flex-col sm:items-start sm:gap-4 sm:px-7 sm:py-7 ${
              i > 0 ? 'max-sm:border-t max-sm:border-white/10' : ''
            }`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-crimson-bright text-white shadow-[0_8px_24px_-8px_rgba(229,48,62,0.7)] transition-transform duration-300 group-hover:scale-110">
              <it.icon size={22} strokeWidth={1.8} />
            </span>
            <span className="flex-1">
              <span className="block text-lg font-semibold text-snow sm:text-xl">{it.title}</span>
              <span className="mt-1 block text-[15px] leading-snug text-snow/75">{it.sub}</span>
            </span>
            <span className="flex items-center gap-1 text-sm font-medium text-crimson-bright sm:mt-auto">
              <span className="max-sm:hidden">Commencer</span>
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
