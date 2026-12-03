import { motion, useScroll, useTransform } from 'framer-motion'
import { siteConfig } from '../../config/site'
import { EventLogo } from './EventLogo'
import { MuseumLogo } from './MuseumLogo'

export function Header() {
  const { scrollY } = useScroll()
  const background = useTransform(
    scrollY,
    [0, 80],
    ['rgba(5, 9, 20, 0)', 'rgba(5, 9, 20, 0.78)'],
  )
  const blur = useTransform(scrollY, [0, 80], ['blur(0px)', 'blur(14px)'])

  return (
    <motion.header
      style={{ backgroundColor: background, backdropFilter: blur }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="border-b border-ice/[0.06] bg-void/30 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[4.25rem] sm:px-6 lg:px-8">
          <a
            href={siteConfig.routes.home}
            className="group min-w-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
            aria-label={`${siteConfig.museum.name} — Accueil`}
          >
            <MuseumLogo />
          </a>

          <a
            href="https://www.nuitdelinfo.com/"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
            aria-label="Site officiel de la Nuit de l'Info"
          >
            <EventLogo />
          </a>
        </div>
      </div>
    </motion.header>
  )
}
