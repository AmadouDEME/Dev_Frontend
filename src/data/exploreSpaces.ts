export type ExploreSpaceId = 'education' | 'sante' | 'science' | 'mystere'
export type AchievementPeriod = 'past' | 'future'

export type SubjectVisualId =
  | 'khan-academy'
  | 'remote-learning'
  | 'ai-tutor'
  | 'live-translation'
  | 'hpv-vaccine'
  | 'covid-vaccine'
  | 'bioprinted-organs'
  | 'predictive-ai-medicine'
  | 'gravitational-waves'
  | 'black-hole-image'
  | 'mars-presence'
  | 'nuclear-fusion'
  | 'denisova-human'
  | 'higgs-boson'
  | 'alone-in-universe'
  | 'dark-matter'

export type MuseumAchievement = {
  id: SubjectVisualId
  spaceId: ExploreSpaceId
  period: AchievementPeriod
  periodRange: '2006–2026' | '2027–2046'
  badge: 'PASSÉ' | 'FUTUR POSSIBLE'
  categoryLabel: 'Réussite du passé' | 'Réussite possible du futur'
  year?: number
  title: string
  description: string
}

export type ExploreThemeMeta = {
  id: ExploreSpaceId
  number: string
  title: string
  introduction: string
  ambianceLabel: string
}

export const EXPLORE_THEMES: Record<ExploreSpaceId, ExploreThemeMeta> = {
  education: {
    id: 'education',
    number: 'ESPACE 01',
    title: 'ÉDUCATION',
    introduction:
      "L'éducation transforme les sociétés et ouvre de nouvelles possibilités à l'humanité.",
    ambianceLabel: 'Bibliothèque numérique & réseaux de savoir',
  },
  sante: {
    id: 'sante',
    number: 'ESPACE 02',
    title: 'SANTÉ',
    introduction:
      'Les progrès de la médecine repoussent les limites de la prévention, des soins et de la santé humaine.',
    ambianceLabel: 'Architecture moléculaire & biomédecine',
  },
  science: {
    id: 'science',
    number: 'ESPACE 03',
    title: 'SCIENCE',
    introduction:
      "La science repousse les frontières de nos connaissances et nous aide à comprendre l'univers.",
    ambianceLabel: 'Observatoire astrophysique & énergie',
  },
  mystere: {
    id: 'mystere',
    number: 'ESPACE 04',
    title: 'MYSTÈRES',
    introduction:
      'Certaines questions restent parmi les plus grandes énigmes de l’humanité. La recherche continue de repousser les limites du connu.',
    ambianceLabel: 'Cosmos profond, particules & ADN ancien',
  },
}

export const EXPLORE_THEME_ORDER: ExploreSpaceId[] = [
  'education',
  'sante',
  'science',
  'mystere',
]

export const MUSEUM_ACHIEVEMENTS: MuseumAchievement[] = [
  // ESPACE 01 — ÉDUCATION
  {
    id: 'khan-academy',
    spaceId: 'education',
    period: 'past',
    periodRange: '2006–2026',
    badge: 'PASSÉ',
    categoryLabel: 'Réussite du passé',
    year: 2008,
    title: 'Khan Academy',
    description:
      'Une plateforme qui rend accessibles gratuitement des cours et des exercices en ligne.',
  },
  {
    id: 'remote-learning',
    spaceId: 'education',
    period: 'past',
    periodRange: '2006–2026',
    badge: 'PASSÉ',
    categoryLabel: 'Réussite du passé',
    year: 2020,
    title: 'Enseignement à distance',
    description:
      'Les classes virtuelles ont permis à de nombreux élèves et étudiants de poursuivre leur apprentissage pendant la pandémie.',
  },
  {
    id: 'ai-tutor',
    spaceId: 'education',
    period: 'future',
    periodRange: '2027–2046',
    badge: 'FUTUR POSSIBLE',
    categoryLabel: 'Réussite possible du futur',
    title: 'Professeur intelligent personnel',
    description:
      'Une intelligence artificielle pourrait adapter les explications et les exercices au niveau de chaque élève.',
  },
  {
    id: 'live-translation',
    spaceId: 'education',
    period: 'future',
    periodRange: '2027–2046',
    badge: 'FUTUR POSSIBLE',
    categoryLabel: 'Réussite possible du futur',
    title: 'Traduction instantanée des cours',
    description:
      "Des outils pourraient permettre aux élèves de suivre des cours dans leur langue, même si l'enseignant parle une autre langue.",
  },

  // ESPACE 02 — SANTÉ
  {
    id: 'hpv-vaccine',
    spaceId: 'sante',
    period: 'past',
    periodRange: '2006–2026',
    badge: 'PASSÉ',
    categoryLabel: 'Réussite du passé',
    year: 2006,
    title: 'Vaccins contre le HPV',
    description:
      'Une avancée importante pour prévenir certaines infections et plusieurs cancers associés au papillomavirus humain.',
  },
  {
    id: 'covid-vaccine',
    spaceId: 'sante',
    period: 'past',
    periodRange: '2006–2026',
    badge: 'PASSÉ',
    categoryLabel: 'Réussite du passé',
    year: 2020,
    title: 'Vaccins contre la COVID-19',
    description:
      'Le développement rapide de vaccins, notamment à ARN messager, a marqué une étape majeure de la médecine.',
  },
  {
    id: 'bioprinted-organs',
    spaceId: 'sante',
    period: 'future',
    periodRange: '2027–2046',
    badge: 'FUTUR POSSIBLE',
    categoryLabel: 'Réussite possible du futur',
    title: 'Organes bio-imprimés',
    description:
      'Les progrès de la bio-impression pourraient permettre de fabriquer des tissus et, à terme, certains organes destinés aux transplantations.',
  },
  {
    id: 'predictive-ai-medicine',
    spaceId: 'sante',
    period: 'future',
    periodRange: '2027–2046',
    badge: 'FUTUR POSSIBLE',
    categoryLabel: 'Réussite possible du futur',
    title: 'Médecine prédictive par IA',
    description:
      "L'analyse des données médicales pourrait aider à repérer plus tôt certains risques et à personnaliser la prévention.",
  },

  // ESPACE 03 — SCIENCE
  {
    id: 'gravitational-waves',
    spaceId: 'science',
    period: 'past',
    periodRange: '2006–2026',
    badge: 'PASSÉ',
    categoryLabel: 'Réussite du passé',
    year: 2015,
    title: 'Détection des ondes gravitationnelles',
    description:
      'Une première détection directe a confirmé une prédiction majeure de la théorie de la relativité générale.',
  },
  {
    id: 'black-hole-image',
    spaceId: 'science',
    period: 'past',
    periodRange: '2006–2026',
    badge: 'PASSÉ',
    categoryLabel: 'Réussite du passé',
    year: 2019,
    title: "Première image d'un trou noir",
    description:
      "L'Event Horizon Telescope a obtenu la première image de l'ombre d'un trou noir.",
  },
  {
    id: 'mars-presence',
    spaceId: 'science',
    period: 'future',
    periodRange: '2027–2046',
    badge: 'FUTUR POSSIBLE',
    categoryLabel: 'Réussite possible du futur',
    title: 'Présence humaine durable sur Mars',
    description:
      'Des missions futures pourraient établir des infrastructures permettant des séjours humains prolongés sur Mars.',
  },
  {
    id: 'nuclear-fusion',
    spaceId: 'science',
    period: 'future',
    periodRange: '2027–2046',
    badge: 'FUTUR POSSIBLE',
    categoryLabel: 'Réussite possible du futur',
    title: 'Énergie de fusion nucléaire',
    description:
      "Si les défis techniques et économiques sont résolus, la fusion pourrait contribuer à produire de l'électricité à grande échelle.",
  },

  // ESPACE 04 — MYSTÈRES
  {
    id: 'denisova-human',
    spaceId: 'mystere',
    period: 'past',
    periodRange: '2006–2026',
    badge: 'PASSÉ',
    categoryLabel: 'Réussite du passé',
    year: 2010,
    title: "Découverte de l'humain de Denisova",
    description:
      "L'analyse d'ADN ancien a révélé une population humaine archaïque jusque-là inconnue.",
  },
  {
    id: 'higgs-boson',
    spaceId: 'mystere',
    period: 'past',
    periodRange: '2006–2026',
    badge: 'PASSÉ',
    categoryLabel: 'Réussite du passé',
    year: 2012,
    title: 'Découverte du boson de Higgs',
    description:
      "Les expériences du CERN ont confirmé l'existence d'une particule fondamentale pour le modèle standard.",
  },
  {
    id: 'alone-in-universe',
    spaceId: 'mystere',
    period: 'future',
    periodRange: '2027–2046',
    badge: 'FUTUR POSSIBLE',
    categoryLabel: 'Réussite possible du futur',
    title: "Sommes-nous seuls dans l'Univers ?",
    description:
      "L'exploration spatiale et l'étude des exoplanètes pourraient apporter des indices sur l'existence d'une vie extraterrestre.",
  },
  {
    id: 'dark-matter',
    spaceId: 'mystere',
    period: 'future',
    periodRange: '2027–2046',
    badge: 'FUTUR POSSIBLE',
    categoryLabel: 'Réussite possible du futur',
    title: 'Quelle est la nature de la matière noire ?',
    description:
      'De futures expériences pourraient aider à identifier la matière invisible qui influence le mouvement des galaxies.',
  },
]

export function getAchievementsBySpace(spaceId: ExploreSpaceId) {
  const items = MUSEUM_ACHIEVEMENTS.filter((item) => item.spaceId === spaceId)
  return {
    past: items.filter((item) => item.period === 'past'),
    future: items.filter((item) => item.period === 'future'),
    all: items,
  }
}
