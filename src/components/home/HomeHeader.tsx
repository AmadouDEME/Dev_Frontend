import { Coins, Sparkles } from 'lucide-react'
import logoKpsPingu from '../../assets/logos/LOGO_KPS_PINGU.png'

type HomeHeaderProps = {
  score: number
  tokens: number
}

export function HomeHeader({ score, tokens }: HomeHeaderProps) {
  return (
    <header className="w-full border-b border-[#00B8B0]/15 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        {/* Gauche : Score, Jetons */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00B8B0]/30 bg-[#E6FAF8] px-4 py-1.5 text-xs font-semibold text-[#0B1F3A] sm:text-sm">
            <Sparkles className="h-4 w-4 text-[#00A39C]" aria-hidden />
            <span>
              Mon score : <strong className="font-mono text-[#008C85]">{score} XP</strong>
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#00B8B0]/30 bg-[#E6FAF8] px-4 py-1.5 text-xs font-semibold text-[#0B1F3A] sm:text-sm">
            <Coins className="h-4 w-4 text-[#00A39C]" aria-hidden />
            <span>
              Mes jetons : <strong className="font-mono text-[#008C85]">{tokens}</strong>
            </span>
          </div>
        </div>

        {/* Droite : Icône Pingu (défi KPS) à côté du logo */}
        <div className="flex items-center gap-3">
          <button
            id="pingu-icon"
            type="button"
            data-pingu-trigger="true"
            title="Jouer à « Pingu prend la page ! » (Défi KPS)"
            aria-label="Lancer le mini-jeu Pingu prend la page"
            className="group inline-flex items-center gap-2 rounded-full border border-[#00B8B0]/30 bg-[#E6FAF8] px-3.5 py-1.5 text-xs font-bold text-[#0B1F3A] shadow-sm transition hover:-translate-y-0.5 hover:border-[#00B8B0] hover:bg-[#DCF8F6] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8B0] sm:text-sm"
          >
            <img
              src={logoKpsPingu}
              alt=""
              aria-hidden="true"
              className="h-6 w-6 object-contain transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
              draggable={false}
            />
            <span>Pingu</span>
          </button>

          <img
            src={logoKpsPingu}
            alt="Logo du musée"
            className="h-11 w-auto object-contain sm:h-12"
            draggable={false}
          />
        </div>
      </div>
    </header>
  )
}
