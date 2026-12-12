'use client'
import Image from 'next/image'

/**
 * Fond du haut de page : image d'ambiance plein écran (verticale sur cellulaire),
 * remplacée par une vidéo en boucle si `video` est fourni. Images d'ambiance générées,
 * pas des propriétés à vendre.
 */
export default function HeroCinema({ image, imageMobile, video }: { image: string; imageMobile: string; video?: string | null }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={`absolute inset-0 hidden md:block ${video ? '' : 'animate-slow-zoom'}`}>
        {video ? (
          <video
            className="h-full w-full object-cover"
            src={video}
            poster={image}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => {
              e.currentTarget.playbackRate = 0.7
            }}
          />
        ) : (
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover object-right" />
        )}
      </div>
      <div className="absolute inset-0 animate-slow-zoom md:hidden">
        <Image src={imageMobile} alt="" fill priority sizes="100vw" className="object-cover object-bottom" />
      </div>

      {/* Voiles : lisibilité du texte à gauche, fondu vers le bas */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,12,0.92)_0%,rgba(5,7,12,0.72)_35%,rgba(5,7,12,0.15)_65%,rgba(5,7,12,0.35)_100%)] max-md:bg-[linear-gradient(180deg,rgba(5,7,12,0.85)_0%,rgba(5,7,12,0.55)_45%,rgba(5,7,12,0.2)_70%,rgba(5,7,12,0.9)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
      <div className="absolute -left-48 -top-48 h-[700px] w-[700px] animate-glow rounded-full bg-navy-bright/[0.14] blur-[160px]" />
      <div className="absolute -right-40 bottom-0 h-[420px] w-[420px] animate-glow rounded-full bg-crimson/[0.14] blur-[150px] [animation-delay:-4s]" />
    </div>
  )
}
