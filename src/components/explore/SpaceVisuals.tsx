import { motion, useTransform, type MotionValue } from 'framer-motion'
import aiTutorImg from '../../assets/explore/ai-tutor.jpg'
import aloneInUniverseImg from '../../assets/explore/alone-in-universe.jpg'
import bioprintedOrgansImg from '../../assets/explore/bioprinted-organs.jpg'
import blackHoleImg from '../../assets/explore/black-hole-image.jpg'
import covidVaccineImg from '../../assets/explore/covid-vaccine.jpg'
import darkMatterImg from '../../assets/explore/dark-matter.jpg'
import denisovaHumanImg from '../../assets/explore/denisova-human.jpg'
import gravitationalWavesImg from '../../assets/explore/gravitational-waves.jpg'
import heroEducationImg from '../../assets/explore/hero-education.jpg'
import heroMystereImg from '../../assets/explore/hero-mystere.jpg'
import heroSanteImg from '../../assets/explore/hero-sante.jpg'
import heroScienceImg from '../../assets/explore/hero-science.jpg'
import higgsBosonImg from '../../assets/explore/higgs-boson.jpg'
import hpvVaccineImg from '../../assets/explore/hpv-vaccine.jpg'
import khanAcademyImg from '../../assets/explore/khan-academy.jpg'
import liveTranslationImg from '../../assets/explore/live-translation.jpg'
import marsPresenceImg from '../../assets/explore/mars-presence.jpg'
import nuclearFusionImg from '../../assets/explore/nuclear-fusion.jpg'
import predictiveAiMedicineImg from '../../assets/explore/predictive-ai-medicine.jpg'
import remoteLearningImg from '../../assets/explore/remote-learning.jpg'
import type { ExploreSpaceId, SubjectVisualId } from '../../data/exploreSpaces'

const HERO_IMAGES: Record<ExploreSpaceId, { src: string; alt: string }> = {
  education: {
    src: heroEducationImg,
    alt: 'Bibliothèque moderne futuriste dédiée au savoir',
  },
  sante: {
    src: heroSanteImg,
    alt: 'Structure moléculaire d’ADN et recherche biomédicale',
  },
  science: {
    src: heroScienceImg,
    alt: 'Nébuleuse de la Carène observée par télescope spatial',
  },
  mystere: {
    src: heroMystereImg,
    alt: 'Champ ultra-profond du cosmos observé par Hubble',
  },
}

const SUBJECT_IMAGES: Record<SubjectVisualId, { src: string; alt: string }> = {
  'khan-academy': {
    src: khanAcademyImg,
    alt: 'Tableau numérique interactif de cours Khan Academy',
  },
  'remote-learning': {
    src: remoteLearningImg,
    alt: 'Apprentissage à distance sur ordinateur',
  },
  'ai-tutor': {
    src: aiTutorImg,
    alt: 'Illustration d’un professeur intelligent personnel par IA',
  },
  'live-translation': {
    src: liveTranslationImg,
    alt: 'Cabine d’interprétation et traduction multilingue',
  },
  'hpv-vaccine': {
    src: hpvVaccineImg,
    alt: 'Vaccin et seringue de prévention contre le HPV',
  },
  'covid-vaccine': {
    src: covidVaccineImg,
    alt: 'Flacon de vaccin à ARN messager contre la COVID-19',
  },
  'bioprinted-organs': {
    src: bioprintedOrgansImg,
    alt: 'Recherche en bio-impression 3D de tissus humains',
  },
  'predictive-ai-medicine': {
    src: predictiveAiMedicineImg,
    alt: 'Analyse prédictive d’imagerie médicale assistée par IA',
  },
  'gravitational-waves': {
    src: gravitationalWavesImg,
    alt: 'Observatoire interféromètre LIGO pour les ondes gravitationnelles',
  },
  'black-hole-image': {
    src: blackHoleImg,
    alt: 'Première image du trou noir M87* par l’Event Horizon Telescope',
  },
  'mars-presence': {
    src: marsPresenceImg,
    alt: 'Concept d’habitat humain durable sur Mars (NASA)',
  },
  'nuclear-fusion': {
    src: nuclearFusionImg,
    alt: 'Plasma lumineux dans un réacteur tokamak de fusion nucléaire',
  },
  'denisova-human': {
    src: denisovaHumanImg,
    alt: 'Phalange fossile de l’humain de Denisova',
  },
  'higgs-boson': {
    src: higgsBosonImg,
    alt: 'Simulation d’une collision du boson de Higgs au CERN (CMS)',
  },
  'alone-in-universe': {
    src: aloneInUniverseImg,
    alt: 'Vue d’artiste de l’exoplanète Kepler-452b (NASA)',
  },
  'dark-matter': {
    src: darkMatterImg,
    alt: 'Lentille gravitationnelle de l’amas Abell 2744 (Hubble)',
  },
}

type ThemeVisualStageProps = {
  spaceId: ExploreSpaceId
  mouseX: MotionValue<number>
  mouseY: MotionValue<number>
}

export function ThemeAmbientLayer({ spaceId }: { spaceId: ExploreSpaceId }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,184,176,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,184,176,0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {spaceId === 'education' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 14% 16%, rgba(0, 184, 176, 0.14), transparent 44%), radial-gradient(circle at 86% 82%, rgba(6, 182, 212, 0.1), transparent 44%)',
            }}
          />
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-[8%] top-[18%] h-24 w-32 rounded-2xl border border-[#00B8B0]/15 bg-white/45 backdrop-blur-sm"
          />
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -4, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[14%] left-[6%] h-20 w-24 rounded-2xl border border-[#06B6D4]/15 bg-[#E6FAF8]/40"
          />
        </>
      )}

      {spaceId === 'sante' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 84% 14%, rgba(6, 182, 212, 0.14), transparent 45%), radial-gradient(circle at 16% 84%, rgba(0, 184, 176, 0.11), transparent 42%)',
            }}
          />
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-16 top-[26%] h-72 w-72 rounded-full border border-[#00B8B0]/20"
          />
          <motion.div
            animate={{ scale: [1.05, 0.96, 1.05], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-14 bottom-[12%] h-56 w-56 rounded-full border border-[#06B6D4]/20"
          />
        </>
      )}

      {spaceId === 'science' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 8%, rgba(0, 184, 176, 0.14), transparent 48%), radial-gradient(circle at 90% 78%, rgba(11, 31, 58, 0.06), transparent 40%)',
            }}
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-dashed border-[#00B8B0]/20"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full border border-[#0B1F3A]/10"
          />
        </>
      )}

      {spaceId === 'mystere' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 18% 18%, rgba(11, 31, 58, 0.09), transparent 44%), radial-gradient(circle at 82% 24%, rgba(0, 184, 176, 0.14), transparent 46%)',
            }}
          />
          <motion.div
            animate={{ opacity: [0.2, 0.45, 0.2], scale: [0.98, 1.04, 0.98] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-[10%] top-[22%] h-64 w-64 rounded-full border border-dotted border-[#0B1F3A]/20"
          />
          <motion.div
            animate={{ y: [0, -10, 0], x: [0, 8, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[18%] left-[9%] h-3 w-3 rounded-full bg-[#00B8B0]/45 shadow-[0_0_16px_rgba(0,184,176,0.7)]"
          />
        </>
      )}
    </div>
  )
}

export function ThemeVisualStage({ spaceId, mouseX, mouseY }: ThemeVisualStageProps) {
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-8, 8])
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [6, -6])
  const translateX = useTransform(mouseX, [-0.5, 0.5], [-10, 10])
  const translateY = useTransform(mouseY, [-0.5, 0.5], [-8, 8])

  const hero = HERO_IMAGES[spaceId]

  return (
    <div
      className="relative h-64 w-full overflow-hidden rounded-3xl border border-[#00B8B0]/35 bg-[#E6FAF8] p-2 shadow-[0_24px_60px_-20px_rgba(0,184,176,0.4)] sm:h-72"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="relative h-full w-full overflow-hidden rounded-2xl"
        style={{
          rotateY,
          rotateX,
          x: translateX,
          y: translateY,
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={hero.src}
          alt={hero.alt}
          className="h-full w-full object-cover"
          draggable={false}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/45 via-transparent to-[#00B8B0]/15"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute inset-2 rounded-xl border border-white/30"
          aria-hidden
        />
      </motion.div>
    </div>
  )
}

type SubjectIllustrationProps = {
  id: SubjectVisualId
  isFuture: boolean
  large?: boolean
}

export function SubjectIllustration({
  id,
  isFuture,
  large = false,
}: SubjectIllustrationProps) {
  const media = SUBJECT_IMAGES[id]

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border ${
        isFuture
          ? 'border-[#06B6D4]/40 bg-[#E6FAF8]'
          : 'border-[#00B8B0]/30 bg-[#F4FCFB]'
      } ${large ? 'h-64 sm:h-80' : 'h-48'}`}
    >
      <img
        src={media.src}
        alt={media.alt}
        loading={large ? 'eager' : 'lazy'}
        className={`h-full w-full object-cover transition-transform duration-500 ${
          large ? 'hover:scale-[1.03]' : 'group-hover:scale-105'
        }`}
        draggable={false}
      />

      <div
        className={`pointer-events-none absolute inset-0 ${
          isFuture
            ? 'bg-gradient-to-t from-[#0B1F3A]/35 via-transparent to-[#06B6D4]/15'
            : 'bg-gradient-to-t from-[#0B1F3A]/30 via-transparent to-transparent'
        }`}
        aria-hidden
      />
    </div>
  )
}
