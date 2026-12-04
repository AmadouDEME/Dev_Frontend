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

export type SubjectQuiz = {
  question: string
  choices: [string, string, string]
  answerIndex: 0 | 1 | 2
}

const SUBJECT_QUIZZES: Record<SubjectVisualId, SubjectQuiz> = {
  'khan-academy': {
    question: 'Que propose principalement Khan Academy ?',
    choices: [
      'Des cours et exercices gratuits en ligne',
      'Des lanceurs spatiaux réutilisables',
      'Des vaccins à ARN messager',
    ],
    answerIndex: 0,
  },
  'remote-learning': {
    question: 'Qu’ont permis les classes virtuelles en 2020 ?',
    choices: [
      'Poursuivre les apprentissages à distance',
      'Observer les ondes gravitationnelles',
      'Fabriquer des organes bio-imprimés',
    ],
    answerIndex: 0,
  },
  'ai-tutor': {
    question: 'Comment un professeur intelligent personnel pourrait-il aider chaque élève ?',
    choices: [
      'En adaptant explications et exercices à son niveau',
      'En supprimant tous les exercices',
      'En remplaçant l’électricité',
    ],
    answerIndex: 0,
  },
  'live-translation': {
    question: 'Quel rôle joueraient les outils de traduction instantanée des cours ?',
    choices: [
      'Suivre un cours dans sa langue en direct',
      'Mesurer la matière noire',
      'Sélectionner des cellules souches',
    ],
    answerIndex: 0,
  },
  'hpv-vaccine': {
    question: 'Que permet de prévenir la vaccination contre le HPV ?',
    choices: [
      'Certaines infections et cancers associés au papillomavirus',
      'Les éruptions solaires',
      'Les pannes de satellites',
    ],
    answerIndex: 0,
  },
  'covid-vaccine': {
    question: 'Quelle technologie vaccinale a marqué l’année 2020 ?',
    choices: [
      'Les vaccins à ARN messager',
      'La fusion nucléaire par laser',
      'Les télescopes radio',
    ],
    answerIndex: 0,
  },
  'bioprinted-organs': {
    question: 'Quel objectif poursuivent les progrès de la bio-impression ?',
    choices: [
      'Fabriquer des tissus et certains organes pour les transplantations',
      'Cartographier la planète Mars',
      'Détecter le boson de Higgs',
    ],
    answerIndex: 0,
  },
  'predictive-ai-medicine': {
    question: 'Comment l’analyse des données médicales par IA pourrait-elle aider ?',
    choices: [
      'Repérer plus tôt certains risques et personnaliser la prévention',
      'Traduire des cours en temps réel',
      'Observer un trou noir',
    ],
    answerIndex: 0,
  },
  'gravitational-waves': {
    question: 'Quelle théorie majeure la détection de 2015 a-t-elle confirmée ?',
    choices: [
      'La relativité générale',
      'La bio-impression 3D',
      'Le modèle linguistique',
    ],
    answerIndex: 0,
  },
  'black-hole-image': {
    question: 'Quel projet a obtenu la première image de l’ombre d’un trou noir ?',
    choices: [
      "L'Event Horizon Telescope",
      'Khan Academy',
      'Le réseau électrique intelligent',
    ],
    answerIndex: 0,
  },
  'mars-presence': {
    question: 'Que pourraient permettre les futures infrastructures sur Mars ?',
    choices: [
      'Des séjours humains prolongés',
      'L’analyse d’ADN de Denisova',
      'La vaccination contre le HPV',
    ],
    answerIndex: 0,
  },
  'nuclear-fusion': {
    question: 'À quoi la fusion nucléaire pourrait-elle contribuer si ses défis sont résolus ?',
    choices: [
      "Produire de l'électricité à grande échelle",
      'Traduire des manuels anciens',
      'Prévenir les virus respiratoires',
    ],
    answerIndex: 0,
  },
  'denisova-human': {
    question: 'Comment a-t-on révélé l’existence de l’humain de Denisova ?',
    choices: [
      "Par l'analyse d'ADN ancien",
      'Par des radiotélescopes spatiaux',
      'Par un accélérateur de fusion',
    ],
    answerIndex: 0,
  },
  'higgs-boson': {
    question: 'Quel organisme a confirmé le boson de Higgs en 2012 ?',
    choices: [
      'Le CERN',
      'L’Event Horizon Telescope',
      'Khan Academy',
    ],
    answerIndex: 0,
  },
  'alone-in-universe': {
    question: 'Quelles observations pourraient apporter des indices sur la vie extraterrestre ?',
    choices: [
      "L'exploration spatiale et l'étude des exoplanètes",
      'Les classes virtuelles scolaires',
      'Les vaccins à ARN messager',
    ],
    answerIndex: 0,
  },
  'dark-matter': {
    question: 'Quel phénomène la matière noire invisible influence-t-elle ?',
    choices: [
      'Le mouvement des galaxies',
      'La traduction vocale en classe',
      'La bio-impression de tissus',
    ],
    answerIndex: 0,
  },
}

export function getAchievementForWheelYear(year: number) {
  const pastItems = MUSEUM_ACHIEVEMENTS.filter((item) => item.period === 'past')
  const futureItems = MUSEUM_ACHIEVEMENTS.filter((item) => item.period === 'future')

  let achievement: MuseumAchievement
  if (year <= 2026) {
    const exactMatches = pastItems.filter((item) => item.year === year)
    if (exactMatches.length > 0) {
      achievement = exactMatches[year % exactMatches.length]
    } else {
      let best = pastItems[0]
      let bestDist = Math.abs((best.year ?? 2006) - year)
      for (const candidate of pastItems) {
        const dist = Math.abs((candidate.year ?? 2006) - year)
        if (dist < bestDist || (dist === bestDist && year % 2 === 1)) {
          best = candidate
          bestDist = dist
        }
      }
      achievement = best
    }
  } else {
    achievement = futureItems[(year - 2027) % futureItems.length]
  }

  const baseQuiz = SUBJECT_QUIZZES[achievement.id]
  const shift = year % 3
  const quiz: SubjectQuiz =
    shift === 0
      ? baseQuiz
      : {
          question: baseQuiz.question,
          choices: [
            baseQuiz.choices[(3 - shift) % 3],
            baseQuiz.choices[(4 - shift) % 3],
            baseQuiz.choices[(5 - shift) % 3],
          ],
          answerIndex: ((baseQuiz.answerIndex + shift) % 3) as 0 | 1 | 2,
        }

  return {
    achievement,
    theme: EXPLORE_THEMES[achievement.spaceId],
    quiz,
  }
}
