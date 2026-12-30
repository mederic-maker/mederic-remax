'use client'
import Image from 'next/image'
import { useState } from 'react'
import { Play } from 'lucide-react'

/** Vidéo verticale : image fixe d'abord, le fichier se charge seulement au clic (avec le son). */
export default function BuyerVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[400px] overflow-hidden rounded-[28px] border border-white/10 bg-ink2 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
      {playing ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          poster={poster}
          aria-label={label}
          controls
          autoPlay
          playsInline
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Lire la vidéo : ${label}`}
          className="group absolute inset-0 h-full w-full"
        >
          <Image src={poster} alt="" fill sizes="(max-width: 640px) 90vw, 400px" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]" />
          <span className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full bg-snow px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105">
            <Play size={16} fill="currentColor" /> Regarder la vidéo
          </span>
        </button>
      )}
    </div>
  )
}
