'use client'
import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'

export default function ContactForm({ listingId }: { listingId?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const firstRef = useRef<HTMLInputElement>(null)

  // Pré-remplit le message quand on choisit une intention ailleurs sur la page
  useEffect(() => {
    const onIntent = (e: Event) => {
      const text = (e as CustomEvent<string>).detail
      if (messageRef.current && text) messageRef.current.value = text
      setTimeout(() => firstRef.current?.focus({ preventScroll: true }), 700)
    }
    window.addEventListener('contact-intent', onIntent)
    return () => window.removeEventListener('contact-intent', onIntent)
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, listing_id: listingId ?? null }),
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-center justify-center text-center gap-4 py-14 px-6 border border-line rounded-sm bg-ink2 animate-fade-up">
        <CheckCircle2 size={40} strokeWidth={1.2} className="text-snow" />
        <div className="font-serif text-2xl text-snow">Message envoyé !</div>
        <p className="text-sm text-ash max-w-[300px] leading-relaxed">
          Merci pour votre confiance — je vous réponds personnellement le jour même.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="text-xs uppercase tracking-[0.1em] text-fog underline underline-offset-4 hover:text-snow transition-colors"
        >
          Envoyer un autre message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
      {/* Champ piège anti-robots, invisible pour les humains */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">Site web</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-first" className="label">Prénom</label>
          <input ref={firstRef} id="cf-first" name="first_name" required className="input-field" placeholder="Jean" autoComplete="given-name" />
        </div>
        <div>
          <label htmlFor="cf-last" className="label">Nom</label>
          <input id="cf-last" name="last_name" required className="input-field" placeholder="Dupont" autoComplete="family-name" />
        </div>
      </div>
      <div>
        <label htmlFor="cf-phone" className="label">Téléphone</label>
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          required
          inputMode="tel"
          pattern="^[\s()+.\-]*(\d[\s()+.\-]*){10,15}$"
          title="Entrez un numéro de téléphone à 10 chiffres, par exemple 819-555-1234"
          className="input-field"
          placeholder="819-555-1234"
          autoComplete="tel"
        />
      </div>
      <div>
        <label htmlFor="cf-email" className="label">Courriel <span className="text-ash normal-case">(optionnel)</span></label>
        <input id="cf-email" name="email" type="email" className="input-field" placeholder="jean@exemple.com" autoComplete="email" />
      </div>
      <div>
        <label htmlFor="cf-message" className="label">Message</label>
        <textarea
          ref={messageRef}
          id="cf-message"
          name="message"
          required
          rows={4}
          className="input-field resize-none"
          placeholder="Décrivez votre projet immobilier..."
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-dark w-full disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none"
      >
        {status === 'sending' ? (
          'Envoi en cours…'
        ) : (
          <>
            Envoyer le message <Send size={13} strokeWidth={1.8} />
          </>
        )}
      </button>

      {status === 'error' && (
        <p className="text-xs text-red-400 text-center">
          Une erreur s&apos;est produite. Veuillez réessayer ou m&apos;appeler au{' '}
          <a href="tel:+18197439192" className="underline">819-743-9192</a>.
        </p>
      )}
    </form>
  )
}
