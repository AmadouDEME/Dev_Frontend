import { Atom, GraduationCap, HeartPulse, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type SpaceId = 'education' | 'sante' | 'science' | 'mystere'

export type MuseumSpace = {
  id: SpaceId
  title: string
  subtitle: string
  icon: LucideIcon
  summary: string
  highlights: string[]
}

export const MUSEUM_SPACES: MuseumSpace[] = [
  {
    id: 'education',
    title: 'ÉDUCATION',
    subtitle: 'Savoir et apprentissage',
    icon: GraduationCap,
    summary:
      'Des plateformes ouvertes aux parcours immersifs, découvrez comment la transmission du savoir évolue de 2006 à 2046.',
    highlights: ['Apprentissage interactif', 'Savoir accessible', 'Pédagogies du futur'],
  },
  {
    id: 'sante',
    title: 'SANTÉ',
    subtitle: 'Médecine et bien-être',
    icon: HeartPulse,
    summary:
      'Génomique, thérapies ciblées et médecine prédictive transforment la prévention et le soin humain.',
    highlights: ['Médecine personnalisée', 'Bio-impression', 'Diagnostics précoces'],
  },
  {
    id: 'science',
    title: 'SCIENCE',
    subtitle: 'Recherche et découvertes',
    icon: Atom,
    summary:
      'Intelligence artificielle, espace, climat et énergie propre repoussent les frontières de la connaissance.',
    highlights: ['IA et robotique', 'Exploration spatiale', 'Énergies décarbonées'],
  },
  {
    id: 'mystere',
    title: 'MYSTÈRES',
    subtitle: 'Énigmes et horizons futurs',
    icon: Sparkles,
    summary:
      'Percées inattendues, phénomènes encore inexpliqués et innovations à inventer d’ici 2046.',
    highlights: ['Énigmes du temps', 'Futurs possibles', 'Défis ouverts'],
  },
]
