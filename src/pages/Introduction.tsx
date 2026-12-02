import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import { Droplets, Shirt } from 'lucide-react'

const Introduction: React.FC = () => {
  const navigate = useNavigate()
  const [selectedCard, setSelectedCard] = useState<string | null>(null)

  const handleContinue = () => {
    navigate('/journey')
  }

  return (
    <div className="min-h-screen bg-water-light flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display font-bold text-4xl md:text-5xl text-water-deep text-center mb-4">
          Comprendre l'eau invisible
        </h1>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Avant de commencer, découvre la différence entre l'eau que tu vois et celle qui se cache derrière tes objets.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Eau directe */}
          <div
            className={`bg-white rounded-2xl p-8 border-2 transition-all cursor-pointer ${
              selectedCard === 'direct' ? 'border-water-turquoise shadow-lg' : 'border-gray-200 hover:border-water-turquoise'
            }`}
            onClick={() => setSelectedCard('direct')}
            role="button"
            tabIndex={0}
            aria-pressed={selectedCard === 'direct'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setSelectedCard('direct')
              }
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-water-light rounded-full flex items-center justify-center">
                <Droplets className="w-8 h-8 text-water-turquoise" />
              </div>
              <h2 className="font-display font-bold text-2xl text-water-deep">
                Eau directe
              </h2>
            </div>
            <p className="text-gray-600">
              L'eau que tu utilises directement pour boire, te laver ou cuisiner.
              C'est l'eau que tu vois couler du robinet.
            </p>
            <div className="mt-4 p-4 bg-water-light rounded-lg">
              <p className="text-sm text-water-deep font-medium">
                💡 Exemple: Une douche de 5 minutes = ~60 litres
              </p>
            </div>
          </div>

          {/* Eau virtuelle */}
          <div
            className={`bg-white rounded-2xl p-8 border-2 transition-all cursor-pointer ${
              selectedCard === 'virtual' ? 'border-water-turquoise shadow-lg' : 'border-gray-200 hover:border-water-turquoise'
            }`}
            onClick={() => setSelectedCard('virtual')}
            role="button"
            tabIndex={0}
            aria-pressed={selectedCard === 'virtual'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setSelectedCard('virtual')
              }
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-water-light rounded-full flex items-center justify-center">
                <Shirt className="w-8 h-8 text-water-turquoise" />
              </div>
              <h2 className="font-display font-bold text-2xl text-water-deep">
                Eau virtuelle
              </h2>
            </div>
            <p className="text-gray-600">
              L'eau mobilisée tout au long de la fabrication d'un produit.
              Chaque objet possède une histoire hydrique.
            </p>
            <div className="mt-4 p-4 bg-water-light rounded-lg">
              <p className="text-sm text-water-deep font-medium">
                💡 Exemple: Un t-shirt en coton = ~2700 litres
              </p>
            </div>
          </div>
        </div>

        {selectedCard && (
          <div className="bg-water-deep text-white rounded-2xl p-6 mb-8 animate-fadeIn">
            <p className="text-lg">
              {selectedCard === 'direct'
                ? "L'eau directe représente environ 10% de ton empreinte eau totale. L'essentiel se cache dans l'eau virtuelle !"
                : "L'eau virtuelle représente environ 90% de ton empreinte eau totale. C'est là que tes choix ont le plus d'impact !"}
            </p>
          </div>
        )}

        <div className="text-center">
          <Button size="lg" onClick={handleContinue}>
            Commencer mon parcours
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}

export default Introduction
