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
    <div className="glass-tint overflow-hidden rounded-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-1 pt-5 sm:px-7 sm:pt-6">
        <div className="font-serif text-[28px] leading-tight text-snow sm:text-[34px]">Par quoi on commence&nbsp;?</div>
        <span className="flex items-center gap-2 rounded-full bg-white/[0.1] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-snow/90">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Réponse le jour même
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3 sm:p-5">
        {INTENTS.map((it) => (
          <button
            key={it.title}
            onClick={() => goToContact(it.message)}
            className="glass-btn group relative flex items-center gap-4 rounded-2xl px-4 py-4 text-left sm:flex-col sm:items-start sm:gap-4 sm:px-5 sm:py-6"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-snow transition-transform duration-300 group-hover:scale-110">
              <it.icon size={22} strokeWidth={1.8} />
            </span>
            <span className="flex-1">
              <span className="block text-lg font-semibold text-snow sm:text-xl">{it.title}</span>
              <span className="mt-1 block text-[15px] leading-snug text-snow/85">{it.sub}</span>
            </span>
            <span className="flex items-center gap-1 text-sm font-medium text-snow/75 transition-colors group-hover:text-snow sm:mt-auto">
              <span className="max-sm:hidden">Commencer</span>
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
