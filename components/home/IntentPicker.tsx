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

/** Carte « Par quoi on commence ? » du haut de page. */
export default function IntentPicker() {
  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="font-serif text-xl text-snow">Par quoi on commence&nbsp;?</div>
        <span className="text-2xs uppercase tracking-[0.14em] text-ash">Réponse le jour même</span>
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {INTENTS.map((it) => (
          <button
            key={it.title}
            onClick={() => goToContact(it.message)}
            className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson-bright/60 hover:bg-crimson/[0.12] sm:flex-col sm:items-start"
          >
            <it.icon size={18} strokeWidth={1.5} className="shrink-0 text-crimson-bright" />
            <span className="flex-1">
              <span className="block text-md text-snow">{it.title}</span>
              <span className="block text-xs text-ash">{it.sub}</span>
            </span>
            <ArrowUpRight
              size={14}
              className="text-ash transition-colors group-hover:text-crimson-bright sm:hidden"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
