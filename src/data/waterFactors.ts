// Facteurs hydriques documentés (coefficients illustratifs pour le MVP)
// Note: Ces valeurs sont des coefficients de comparaison, pas des litres d'eau réels
// Pour la production, chaque facteur doit avoir une source vérifiable

export const waterFactors = {
  breakfast: {
    drink: {
      coffee: 1.0,
      tea: 0.8,
      water: 0.1,
      juice: 1.5,
    },
    food: {
      bread: 1.0,
      cereals: 1.2,
      eggs: 0.8,
      fruits: 0.5,
    },
  },
  clothing: {
    choice: {
      new: 1.0,
      secondHand: 0.2,
      existing: 0.0,
    },
  },
  transport: {
    choice: {
      walk: 0.0,
      bike: 0.0,
      public: 0.3,
      car: 1.0,
    },
  },
  habits: {
    showerDuration: {
      short: 1.0,
      medium: 2.0,
      long: 3.0,
    },
    tapClosed: {
      yes: 0.5,
      sometimes: 1.0,
      no: 1.5,
    },
  },
}

export const categoryWeights = {
  breakfast: 1.0,
  clothing: 2.0,
  transport: 0.5,
  habits: 1.5,
}

// Sources à documenter pour la production
export const sources = {
  coffee: 'Source à documenter: empreinte eau du café',
  clothing: 'Source à documenter: empreinte eau du textile',
  shower: 'Source à documenter: consommation moyenne douche',
}
