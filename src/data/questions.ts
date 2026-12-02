export const journeyQuestions = {
  breakfast: {
    id: 'breakfast',
    title: 'Mon petit-déjeuner',
    description: 'Choisis tes habitudes du matin',
    questions: [
      {
        id: 'drink',
        question: 'Que bois-tu au petit-déjeuner ?',
        options: [
          { id: 'coffee', label: 'Café', icon: '☕' },
          { id: 'tea', label: 'Thé', icon: '🍵' },
          { id: 'water', label: 'Eau', icon: '💧' },
          { id: 'juice', label: 'Jus de fruit', icon: '🧃' },
        ],
      },
      {
        id: 'food',
        question: 'Que manges-tu ?',
        options: [
          { id: 'bread', label: 'Pain', icon: '🍞' },
          { id: 'cereals', label: 'Céréales', icon: '🥣' },
          { id: 'eggs', label: 'Œufs', icon: '🥚' },
          { id: 'fruits', label: 'Fruits', icon: '🍎' },
        ],
      },
    ],
  },
  clothing: {
    id: 'clothing',
    title: 'Mes vêtements',
    description: 'Tes habitudes d\'achat',
    questions: [
      {
        id: 'choice',
        question: 'Comment choisis-tu tes vêtements ?',
        options: [
          { id: 'new', label: 'Achat neuf', icon: '🛍️' },
          { id: 'secondHand', label: 'Seconde main', icon: '♻️' },
          { id: 'existing', label: 'Vêtements possédés', icon: '👕' },
        ],
      },
    ],
  },
  transport: {
    id: 'transport',
    title: 'Mes déplacements',
    description: 'Comment te déplaces-tu ?',
    questions: [
      {
        id: 'choice',
        question: 'Ton moyen de transport principal',
        options: [
          { id: 'walk', label: 'Marche', icon: '🚶' },
          { id: 'bike', label: 'Vélo', icon: '🚴' },
          { id: 'public', label: 'Transport collectif', icon: '🚌' },
          { id: 'car', label: 'Voiture individuelle', icon: '🚗' },
        ],
      },
    ],
  },
  habits: {
    id: 'habits',
    title: 'Mes habitudes quotidiennes',
    description: 'Tes gestes au quotidien',
    questions: [
      {
        id: 'showerDuration',
        question: 'Durée de ta douche',
        options: [
          { id: 'short', label: 'Courte (3-5 min)', icon: '⏱️' },
          { id: 'medium', label: 'Moyenne (5-10 min)', icon: '⏱️' },
          { id: 'long', label: 'Longue (10+ min)', icon: '⏱️' },
        ],
      },
      {
        id: 'tapClosed',
        question: 'Ferme-tu le robinet pendant le brossage de dents ?',
        options: [
          { id: 'yes', label: 'Oui, toujours', icon: '✅' },
          { id: 'sometimes', label: 'Parfois', icon: '🤔' },
          { id: 'no', label: 'Non', icon: '❌' },
        ],
      },
    ],
  },
}

export const categories = ['breakfast', 'clothing', 'transport', 'habits'] as const
