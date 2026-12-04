import museumLogo from '../../assets/logos/museum-logo.png'

type MuseumLogoProps = {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: 'h-9 w-9',
  md: 'h-10 w-10 sm:h-11 sm:w-11',
  lg: 'h-14 w-14',
}

export function MuseumLogo({ size = 'md', className = '' }: MuseumLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src={museumLogo}
        alt=""
        className={`${sizes[size]} object-contain select-none mix-blend-lighten drop-shadow-[0_0_12px_rgba(54,217,232,0.15)]`}
        draggable={false}
      />
    </div>
  )
}
