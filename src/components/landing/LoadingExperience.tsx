import { LithaLoader } from '@amadoudeme/litha-coffee-loader/react'
import { siteConfig } from '../../config/site'

type LoadingExperienceProps = {
  progress: number
  visible: boolean
}

export function LoadingExperience({ progress, visible }: LoadingExperienceProps) {
  return (
    <LithaLoader
      loading={visible}
      progress={Math.min(100, Math.max(0, Math.round(progress)))}
      drink="espresso"
      messages={[
        `Ouverture de ${siteConfig.museum.shortName}…`,
        'Torréfaction aux granulés de bois…',
        'Le café arrive en voilier-cargo…',
        'Initialisation du portail temporel…',
      ]}
    />
  )
}
