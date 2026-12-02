import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import ChoiceCard from '../components/ui/ChoiceCard'
import { useAppContext } from '../context/AppContext'
import { engagementActions, maxEngagements } from '../data/actions'
import { Download, Share2, Home } from 'lucide-react'
import html2canvas from 'html2canvas'

const Commitment: React.FC = () => {
  const navigate = useNavigate()
  const { selectedEngagements, toggleEngagement } = useAppContext()
  const [showCard, setShowCard] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (cardRef.current) {
      const canvas = await html2canvas(cardRef.current)
      const link = document.createElement('a')
      link.download = 'water-trace-engagement.png'
      link.href = canvas.toDataURL()
      link.click()
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Mon engagement WATER TRACE',
          text: 'Je deviens acteur de la préservation de l\'eau !',
          url: window.location.href,
        })
      } catch (error) {
        console.error('Error sharing:', error)
      }
    }
  }

  const handleRestart = () => {
    navigate('/')
  }

  const selectedActions = engagementActions.filter((action) =>
    selectedEngagements.includes(action.id)
  )

  if (showCard) {
    return (
      <div className="min-h-screen bg-water-light flex items-center justify-center p-4">
        <div
          ref={cardRef}
          className="bg-gradient-to-br from-water-deep to-water-sand rounded-2xl p-8 max-w-md w-full text-white"
        >
          <div className="text-center mb-6">
            <h1 className="font-display font-bold text-3xl mb-2">WATER TRACE</h1>
            <p className="text-water-turquoise">L'eau que tu ne vois pas existe.</p>
          </div>

          <div className="bg-white/10 rounded-xl p-6 mb-6">
            <p className="text-xl font-display font-bold text-center mb-4">
              Je deviens acteur de la préservation de l'eau.
            </p>
            <div className="space-y-2">
              {selectedActions.map((action) => (
                <div key={action.id} className="flex items-center gap-2">
                  <span className="text-2xl">{action.icon}</span>
                  <span className="text-sm">{action.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center text-sm opacity-80">
            <p>Nuit de l'Info 2026</p>
            <p>Association Goutte à Goutte</p>
          </div>
        </div>

        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
          <Button onClick={handleDownload} size="lg">
            <Download className="w-5 h-5 mr-2" />
            Télécharger
          </Button>
          <Button onClick={handleShare} size="lg" variant="secondary">
            <Share2 className="w-5 h-5 mr-2" />
            Partager
          </Button>
          <Button onClick={() => setShowCard(false)} size="lg" variant="outline">
            Retour
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-water-light p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display font-bold text-4xl text-water-deep text-center mb-4">
          Mon engagement
        </h1>
        <p className="text-lg text-gray-600 text-center mb-8">
          Choisis au moins {maxEngagements} gestes que tu t'engages à adopter
        </p>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-water-deep">
              Engagements sélectionnés
            </span>
            <span className="text-sm text-gray-600">
              {selectedEngagements.length}/{maxEngagements}
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-water-turquoise transition-all duration-300"
              style={{ width: `${(selectedEngagements.length / maxEngagements) * 100}%` }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {engagementActions.map((action) => (
            <ChoiceCard
              key={action.id}
              title={action.title}
              description={action.description}
              icon={<span className="text-4xl">{action.icon}</span>}
              selected={selectedEngagements.includes(action.id)}
              onClick={() => toggleEngagement(action.id)}
              disabled={
                !selectedEngagements.includes(action.id) && selectedEngagements.length >= maxEngagements
              }
            />
          ))}
        </div>

        {/* CTA */}
        {selectedEngagements.length >= maxEngagements && (
          <div className="text-center">
            <Button size="lg" onClick={() => setShowCard(true)}>
              Générer ma carte d'engagement
            </Button>
          </div>
        )}

        {/* Restart */}
        <div className="mt-12 text-center">
          <Button variant="outline" onClick={handleRestart}>
            <Home className="w-4 h-4 mr-2" />
            Recommencer
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Commitment
