import Image from 'next/image'

/** Fond du haut de page : photos de propriétés en fondu enchaîné, avec un lent zoom (Ken Burns). */
export default function HeroBackdrop({ images }: { images: string[] }) {
  const slot = 24 / images.length
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {images.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 animate-hero-fade"
          style={{ animationDelay: `${i * slot - 1}s`, opacity: i === 0 ? 1 : 0 }}
        >
          <Image
            src={src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="animate-kenburns object-cover"
            style={{ animationDelay: `${-i * 5}s` }}
          />
        </div>
      ))}
      {/* Voiles : noir bleuté + lueurs bleu marin et rouge */}
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(5,7,12,0.97)_0%,rgba(5,7,12,0.9)_38%,rgba(7,15,36,0.72)_68%,rgba(5,7,12,0.82)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      <div className="absolute -left-48 -top-48 h-[700px] w-[700px] animate-glow rounded-full bg-navy-bright/[0.16] blur-[160px]" />
      <div className="absolute -right-40 bottom-0 h-[520px] w-[520px] animate-glow rounded-full bg-crimson/[0.18] blur-[150px] [animation-delay:-4s]" />
    </div>
  )
}
