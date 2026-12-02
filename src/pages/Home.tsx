import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import WaterDrop from '../components/ui/WaterDrop'
import { useAppContext } from '../context/AppContext'

const Home: React.FC = () => {
  const navigate = useNavigate()
  const { setCurrentStep } = useAppContext()
  const [showEasterEgg, setShowEasterEgg] = useState(false)

  const handleStart = () => {
    setCurrentStep(1)
    navigate('/introduction')
  }

  const handleEasterEggClick = () => {
    setShowEasterEgg(true)
    setTimeout(() => setShowEasterEgg(false), 5000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-water-deep via-water-deep to-water-sand flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-water-turquoise rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-water-light rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Easter Egg - Hidden Water Drop */}
      <button
        onClick={handleEasterEggClick}
        className="absolute bottom-4 right-4 opacity-20 hover:opacity-100 transition-opacity focus:opacity-100 focus:outline-none"
        aria-label="Secret"
        title="Le secret de la goutte"
      >
        <WaterDrop size={24} />
      </button>

      {/* Easter Egg Modal */}
      {showEasterEgg && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center animate-bounce">
            <WaterDrop size={80} animated={true} />
            <h2 className="font-display font-bold text-2xl text-water-deep mt-4 mb-2">
              🎉 Tu as trouvé le secret !
            </h2>
            <p className="text-gray-600 mb-4">
              Chaque geste compte, même celui que personne ne voit.
            </p>
            <div className="inline-block px-4 py-2 bg-water-turquoise text-water-deep rounded-full font-bold">
              🏆 Gardien de l'eau
            </div>
            <button
              onClick={() => setShowEasterEgg(false)}
              className="mt-6 text-water-turquoise hover:underline"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        {/* Logo/Title */}
        <div className="mb-8">
          <h1 className="font-display font-extrabold text-5xl md:text-7xl text-white mb-4">
            WATER TRACE
          </h1>
          <p className="text-xl md:text-2xl text-water-turquoise font-medium">
            L'eau que tu ne vois pas existe.
          </p>
        </div>

        {/* Animated Water Drop */}
        <div className="mb-8 flex justify-center">
          <div className="animate-float">
            <WaterDrop size={120} animated={true} />
          </div>
        </div>

        {/* Description */}
        <p className="text-lg text-gray-300 mb-8 max-w-lg mx-auto">
          Découvre combien d'eau se cache derrière tes habitudes quotidiennes
          et apprends à réduire ton impact.
        </p>

        {/* Time indicator */}
        <div className="mb-8 text-water-sand font-medium">
          ⏱️ 3 minutes pour découvrir ton impact
        </div>

        {/* CTA Button */}
        <Button
          size="lg"
          onClick={handleStart}
          className="text-xl px-12 py-4 shadow-2xl hover:scale-105 transition-transform"
        >
          Explorer ma journée
        </Button>

        {/* Association mention */}
        <div className="mt-12 text-sm text-gray-400">
          <p>Association Goutte à Goutte</p>
          <p className="text-xs mt-1">Nuit de l'Info 2026</p>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  )
}

export default Home
