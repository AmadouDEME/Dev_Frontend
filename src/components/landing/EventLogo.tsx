import { useState } from 'react'
import nuitInfoLogo from '../../assets/logos/nuit-info-logo.jpg'

type EventLogoProps = {
  className?: string
}

/**
 * Logo officiel Nuit de l'Info.
 * Le JPG actuel contient un fond sombre : préférer un PNG transparent dès qu'il sera disponible.
 */
export function EventLogo({ className = '' }: EventLogoProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex h-11 min-w-[7.5rem] items-center justify-center rounded-sm border border-ice/15 bg-night/60 px-3 sm:h-12 ${className}`}
        aria-label="Emplacement logo Nuit de l'Info"
      >
        <span className="font-display text-[0.55rem] tracking-[0.18em] text-muted">
          NUIT DE L&apos;INFO
        </span>
      </div>
    )
  }

  return (
    <img
      src={nuitInfoLogo}
      alt="La Nuit de l'Info"
      className={`h-11 w-auto max-w-[140px] object-contain object-right mix-blend-screen sm:h-12 sm:max-w-[160px] ${className}`}
      draggable={false}
      onError={() => setFailed(true)}
    />
  )
}
