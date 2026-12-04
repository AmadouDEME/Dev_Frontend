export type EraId = 'dawn' | 'connected' | 'horizons'
export type ExhibitId = 'coffee' | 'glasses' | 'roulette'

export type MuseumEra = {
  id: EraId
  range: string
  yearStart: number
  yearEnd: number
  title: string
  subtitle: string
  narrative: string
  exhibitId: ExhibitId
}

export type MuseumExhibit = {
  id: ExhibitId
  name: string
  tagline: string
  description: string
  cta: string
  yearFocus: number
}

export const museumEras: MuseumEra[] = [
  {
    id: 'dawn',
    range: '2006 — 2015',
    yearStart: 2006,
    yearEnd: 2015,
    title: "L'aube numérique",
    subtitle: 'Les fondations de demain',
    narrative:
      'Smartphones, réseaux sociaux, open source : la première décennie pose les bases d’un monde hyperconnecté. Même les gestes les plus ordinaires deviennent des laboratoires d’innovation.',
    exhibitId: 'coffee',
  },
  {
    id: 'connected',
    range: '2016 — 2026',
    yearStart: 2016,
    yearEnd: 2026,
    title: "L'âge connecté",
    subtitle: 'Le présent amplifié',
    narrative:
      'L’intelligence artificielle, la réalité augmentée et les objets portables fusionnent avec le quotidien. Voir le monde ne suffit plus : on le superpose de données.',
    exhibitId: 'glasses',
  },
  {
    id: 'horizons',
    range: '2027 — 2046',
    yearStart: 2027,
    yearEnd: 2046,
    title: 'Horizons',
    subtitle: 'Ce que nous inventerons encore',
    narrative:
      'Projection vers 2046 : interfaces neurales, archives vivantes, voyages narratifs dans le temps. La roulette temporelle ouvre les portes des futurs possibles.',
    exhibitId: 'roulette',
  },
]

export const museumExhibits: Record<ExhibitId, MuseumExhibit> = {
  coffee: {
    id: 'coffee',
    name: 'Machine à café',
    tagline: 'Le carburant des nuits d’innovation',
    description:
      'Derrière chaque percée, une tasse. Activez la machine pour infuser un fragment d’histoire technologique — de 2006 à aujourd’hui.',
    cta: 'INFUSER UNE IDÉE',
    yearFocus: 2008,
  },
  glasses: {
    id: 'glasses',
    name: 'Lunettes connectées',
    tagline: 'Voir au-delà du visible',
    description:
      'Enfilez le regard augmenté : annotations temporelles, inventeurs et ruptures technologiques se superposent à la galerie.',
    cta: 'ACTIVER LA VISION',
    yearFocus: 2024,
  },
  roulette: {
    id: 'roulette',
    name: 'Roulette temporelle',
    tagline: 'Tirez une année, ouvrez un destin',
    description:
      'Faites tourner la roulette pour atterrir entre 2006 et 2046. Chaque année révèle une innovation qui a — ou aura — changé l’humanité.',
    cta: 'LANCER LA ROULETTE',
    yearFocus: 2036,
  },
}

export const innovationFragments: { year: number; title: string; text: string }[] = [
  {
    year: 2007,
    title: 'L’ère du tactile',
    text: 'Le smartphone réinvente la poche : un musée, un studio et un forum dans la paume de la main.',
  },
  {
    year: 2010,
    title: 'Le cloud pour tous',
    text: 'Les données quittent le disque dur. L’innovation devient collaborative, synchrone, mondiale.',
  },
  {
    year: 2016,
    title: 'IA grand public',
    text: 'Assistants vocaux et réseaux neuronaux entrent dans le quotidien — et dans les cafés des hackathons.',
  },
  {
    year: 2020,
    title: 'Monde à distance',
    text: 'La connexion devient infrastructure vitale. Créer, soigner, apprendre : tout passe par le réseau.',
  },
  {
    year: 2024,
    title: 'Vision augmentée',
    text: 'Les lunettes connectées fusionnent rue et interface. L’annotation du réel devient un geste culturel.',
  },
  {
    year: 2026,
    title: 'Nuit de l’Info',
    text: 'Une nuit pour raconter 40 ans d’innovations. The Humanity Museum ouvre ses portes.',
  },
  {
    year: 2032,
    title: 'Archives vivantes',
    text: 'Les musées ne conservent plus seulement des objets : ils simulent des époques entières.',
  },
  {
    year: 2038,
    title: 'Interface neurale douce',
    text: 'Penser une commande suffit. L’outil disparaît ; reste l’intention humaine.',
  },
  {
    year: 2046,
    title: 'Mémoire partagée',
    text: 'L’humanité lit son propre futur dans un portail commun — et choisit ce qu’elle veut devenir.',
  },
]

export function getEraById(id: EraId) {
  return museumEras.find((era) => era.id === id) ?? museumEras[0]
}

export function getExhibitForEra(eraId: EraId) {
  const era = getEraById(eraId)
  return museumExhibits[era.exhibitId]
}

export function pickRandomFragment(seed?: number) {
  const index =
    typeof seed === 'number'
      ? Math.abs(Math.floor(seed)) % innovationFragments.length
      : Math.floor(Math.random() * innovationFragments.length)
  return innovationFragments[index]
}

export function pickFragmentNearYear(year: number) {
  let best = innovationFragments[0]
  let bestDist = Math.abs(best.year - year)
  for (const fragment of innovationFragments) {
    const dist = Math.abs(fragment.year - year)
    if (dist < bestDist) {
      best = fragment
      bestDist = dist
    }
  }
  return best
}
