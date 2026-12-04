type MuseumAtmosphereProps = {
  intensity?: number
}

export function MuseumAtmosphere({ intensity = 1 }: MuseumAtmosphereProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-void" />
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.85 * intensity,
          background:
            'radial-gradient(ellipse 70% 55% at 50% 35%, rgba(11,24,48,0.95) 0%, #050914 72%)',
        }}
      />
      <div
        className="absolute left-1/2 top-[28%] h-[42vmin] w-[42vmin] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          opacity: 0.18 * intensity,
          background:
            'radial-gradient(circle, rgba(54,217,232,0.45) 0%, rgba(35,88,168,0.2) 45%, transparent 70%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{
          background: 'linear-gradient(to top, rgba(5,9,20,0.95), transparent)',
        }}
      />
      <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay [background-image:repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(234,244,255,0.4)_3px)]" />
    </div>
  )
}
