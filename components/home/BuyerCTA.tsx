'use client'
import { ArrowRight, Phone } from 'lucide-react'
import { goToContact } from './IntentPicker'

export default function BuyerCTA() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={() => goToContact("Bonjour Médéric, je cherche à acheter. Secteur, budget et critères : ")}
        className="btn-dark"
      >
        Remplir le formulaire <ArrowRight size={15} />
      </button>
      <a href="tel:+18197439192" className="btn-ghost">
        <Phone size={14} /> 819-743-9192
      </a>
    </div>
  )
}
