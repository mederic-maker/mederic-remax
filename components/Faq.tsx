'use client'
import { useState } from 'react'
import { Plus } from 'lucide-react'

const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "Combien coûtent les services d'un courtier pour un acheteur ?",
    a: "Dans la grande majorité des cas, rien : la rétribution du courtier est assumée par le vendeur lors de la transaction. Vous profitez donc d'un accompagnement professionnel — recherche, visites, négociation, paperasse — sans frais directs.",
  },
  {
    q: 'Comment déterminez-vous le prix de vente de ma propriété ?',
    a: "Par une analyse comparative de marché : je compare votre propriété aux ventes récentes et aux inscriptions actives de votre secteur, en tenant compte de son état, de ses rénovations et des tendances du marché de l'Outaouais. Vous recevez une évaluation réaliste et documentée, gratuitement et sans engagement.",
  },
  {
    q: 'Combien de temps faut-il pour vendre une maison à Gatineau ?',
    a: "Cela varie selon le secteur, le type de propriété et la conjoncture. Une propriété bien préparée et affichée au bon prix trouve généralement preneur beaucoup plus vite. Lors de l'évaluation, je vous présente les délais observés récemment dans votre secteur.",
  },
  {
    q: "Que comprend l'évaluation gratuite ?",
    a: "Une visite de votre propriété, une analyse comparative de marché détaillée, des recommandations concrètes pour maximiser la valeur (préparation, corrections mineures, mise en valeur) et une stratégie de mise en marché. Le tout sans aucune obligation.",
  },
  {
    q: "Dois-je être préapprouvé avant de commencer à visiter ?",
    a: "C'est fortement recommandé. Une préapprobation hypothécaire précise votre budget réel et rend vos offres beaucoup plus crédibles auprès des vendeurs. Je peux vous mettre en contact avec des professionnels hypothécaires de confiance.",
  },
  {
    q: 'Pourquoi passer par un courtier plutôt que vendre soi-même ?',
    a: "Exposition maximale (Centris/MLS, réseau RE/MAX), prix optimisé grâce aux données du marché, négociation menée par un professionnel et protection juridique encadrée par l'OACIQ. Mon objectif : que la transaction vous rapporte plus qu'elle ne vous coûte.",
  },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="divide-y divide-line border-y border-line">
      {FAQ_ITEMS.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-6 py-6 text-left group"
            >
              <span className={`font-serif text-xl md:text-2xl transition-colors group-hover:text-white ${isOpen ? 'text-white' : 'text-fog'}`}>
                {item.q}
              </span>
              <Plus
                size={18}
                className={`shrink-0 text-ash transition-transform duration-300 ${isOpen ? 'rotate-45 text-snow' : ''}`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className="pb-7 pr-10 text-md text-fog leading-[1.85] max-w-[640px]">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
