import { motion } from 'framer-motion'
import { BookOpen, Coins, Type, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useState } from 'react'
import museumLogo from '../../assets/logos/museum-logo.png'
import { site } from '../../config/site'
import { useAnomalies } from '../../features/anomalies/AnomalyContext'
import { useVoice } from '../../features/voice/VoiceContext'
import { LANGS, useLang } from '../../i18n/LangContext'

type Props = {
  tokens: number
  gainPulse: number
  seen: number
  total: number
  bigText: boolean
  onToggleBigText: () => void
}

export function Header({ tokens, gainPulse, seen, total, bigText, onToggleBigText }: Props) {
  const { t, lang, setLang } = useLang()
  const voice = useVoice()
  const { report } = useAnomalies()

  // Bug dans la matrice : toutes les 30 s, pendant 3 s, la période affiche 2064 au lieu de 2046
  const [glitch, setGlitch] = useState(false)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setGlitch(true)
      window.setTimeout(() => setGlitch(false), 3000)
    }, 30000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 lg:px-6">
      <div className="flex items-center gap-3">
        <img src={museumLogo} alt="" className="h-10 w-10 rounded-full bg-ivoire p-1" />
        <div>
          <p className="font-titre text-lg font-bold leading-tight">{site.name}</p>
          <p className="text-xs text-ivoire/55">
            {t('app.tagline')} ·{' '}
            <span onClick={() => glitch && report('periode-glissante')} dir="ltr">
              {glitch ? t('app.period').replace('2046', '2064') : t('app.period')}
            </span>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <motion.span
          key={gainPulse}
          initial={gainPulse ? { scale: 1.35 } : false}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 12 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-laiton px-3 py-1 text-sm font-bold text-nuit"
        >
          <Coins className="h-4 w-4" /> {t('header.tokens', { n: tokens })}
        </motion.span>
        <span className="pastille py-1 text-sm">
          <BookOpen className="h-4 w-4" /> {t('header.works', { n: seen, t: total })}
        </span>

        <div role="group" aria-label={t('header.language')} className="inline-flex rounded-full border border-ivoire/15 p-0.5">
          {LANGS.map((l) => (
            <button
              key={l.id}
              type="button"
              lang={l.id}
              title={l.name}
              aria-pressed={lang === l.id}
              onClick={() => setLang(l.id)}
              className={`min-w-9 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                lang === l.id ? 'bg-ivoire text-nuit' : 'text-ivoire/70 hover:text-ivoire'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <button type="button" onClick={onToggleBigText} aria-pressed={bigText} title={t('header.bigText')} aria-label={t('header.bigText')} className={`btn-contour px-3 py-1.5 ${bigText ? 'border-laiton text-laiton' : ''}`}>
          <Type className="h-4 w-4" /> A+
        </button>
        {voice.supported && (
          <button
            type="button"
            onClick={voice.toggleAutoRead}
            aria-pressed={voice.autoRead}
            className={`btn-contour px-3 py-1.5 ${voice.autoRead ? 'border-laiton bg-laiton/15 text-laiton' : ''}`}
          >
            {voice.autoRead ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            <span className="hidden sm:inline">{voice.autoRead ? t('header.voiceOff') : t('header.voiceOn')}</span>
          </button>
        )}
      </div>
    </header>
  )
}
