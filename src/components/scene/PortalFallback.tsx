type PortalFallbackProps = {
  activating?: boolean
  illumination?: number
}

export function PortalFallback({ activating = false, illumination = 1 }: PortalFallbackProps) {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-void"
      aria-hidden
      style={{ opacity: 0.35 + illumination * 0.65 }}
    >
      <div className="absolute inset-0 bg-void-radial" />

      {/* Architecture stylisée 2D */}
      <div className="absolute left-1/2 top-[46%] w-[min(92vw,720px)] -translate-x-1/2 -translate-y-1/2">
        <div className="relative mx-auto aspect-square max-h-[68vh]">
          {/* Reflet lumineux au sol */}
          <div className="ground-glow absolute inset-x-[8%] bottom-[4%] h-[26%] rounded-[50%] bg-gradient-to-t from-cyan/25 via-portal/15 to-transparent blur-xl" />

          {/* Pilastres */}
          <div className="absolute bottom-[16%] left-[6%] h-[64%] w-[4.5%] rounded-sm bg-gradient-to-b from-night via-[#122038] to-[#070e1a] shadow-cyan-soft">
            <span className="absolute inset-y-4 right-0 w-px bg-cyan/50" />
          </div>
          <div className="absolute bottom-[16%] right-[6%] h-[64%] w-[4.5%] rounded-sm bg-gradient-to-b from-night via-[#122038] to-[#070e1a] shadow-cyan-soft">
            <span className="absolute inset-y-4 left-0 w-px bg-cyan/50" />
          </div>
          <div className="absolute left-[6%] right-[6%] top-[16%] h-[3%] rounded-sm bg-[#122038]" />
          <div className="absolute left-[10%] right-[10%] top-[19.5%] h-px bg-cyan/70" />

          {/* Portail circulaire */}
          <div
            className={`absolute left-1/2 top-[49%] aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-cyan/55 ${
              activating ? 'activate-bloom scale-110' : 'animate-portal-breathe'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(234,244,255,0.22) 0%, rgba(54,217,232,0.24) 26%, rgba(35,88,168,0.45) 54%, rgba(5,9,20,0.95) 78%)',
              boxShadow:
                '0 0 44px rgba(54,217,232,0.35), inset 0 0 55px rgba(35,88,168,0.5)',
            }}
          >
            {/* Ville futuriste visible à travers le portail */}
            <div className="absolute inset-x-[16%] bottom-[12%] flex h-[46%] items-end justify-center gap-1.5 opacity-80">
              <span className="h-[50%] w-[14%] bg-portal/70" />
              <span className="h-[82%] w-[16%] border-t border-cyan/60 bg-night/90" />
              <span className="h-[62%] w-[13%] bg-portal/60" />
              <span className="h-[95%] w-[18%] border-t border-cyan/80 bg-cyan/25" />
              <span className="h-[68%] w-[14%] bg-portal/65" />
            </div>
          </div>

          <div className="pointer-events-none absolute left-1/2 top-[49%] aspect-square w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-portal/35" />
          <div className="pointer-events-none absolute left-1/2 top-[49%] aspect-square w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ice/15" />
        </div>
      </div>

      <div className="haze-layer pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(5,9,20,0.6)_75%)]" />
    </div>
  )
}
