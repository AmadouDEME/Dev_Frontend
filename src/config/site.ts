export const siteConfig = {
  museum: {
    name: 'THE HUMANITY MUSEUM',
    shortName: 'Humanity Museum',
    period: '2006 — 2046',
  },
  team: {
    name: 'TEAM SPIRIT',
    school: 'HORIZON SCHOOL OF DIGITAL TECHNOLOGIES',
    event: "NUIT DE L'INFO 2026",
    edition: 'Édition 2026',
    signature:
      "De 2006 à 2046, explorez les inventions, les découvertes et les réussites qui ont transformé l'humanité.",
  },
  hero: {
    titleLine1: 'TEAM SPIRIT',
    titleLine2: 'Édition 2026',
    cta: 'ENTRER DANS LE MUSÉE',
  },
  timeline: {
    start: 2006,
    present: 2026,
    end: 2046,
  },
  routes: {
    home: '/',
    museum: '/museum',
  },
  museumCopy: {
    galleryTitle: 'Galerie des innovations',
    galleryLead:
      'Parcourez trois ères. À chaque époque, une attraction révèle un fragment de l’histoire humaine.',
  },
  colors: {
    void: '#9dc5bb',
    night: '#0b0103',
    blue: '#2358A8',
    cyan: '#36D9E8',
    ice: '#EAF4FF',
    muted: '#8BA0B8',
  },
} as const

export type SiteConfig = typeof siteConfig
