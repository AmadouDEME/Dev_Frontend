import React, { useEffect, useState } from 'react';
import { getExhibits, Exhibit } from '../../services/api';
import { AchievementCard } from './AchievementCard';

export const AchievementGallery: React.FC = () => {
  const [exhibits, setExhibits] = useState<Exhibit[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  // Chargement des données au montage et lors d'un changement de filtre
  useEffect(() => {
    setLoading(true);
    getExhibits(selectedCategory)
      .then((data) => {
        setExhibits(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Erreur d\'affichage :', err);
        setLoading(false);
      });
  }, [selectedCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Filtres par catégorie */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {[
          { label: 'Toutes', value: '' },
          { label: 'Santé', value: 'sante' },
          { label: 'Éducation', value: 'education' },
          { label: 'Science', value: 'science' },
          { label: 'Mystère', value: 'mystere' },
        ].map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategory(cat.value)}
            className={`px-4 py-2 rounded-full transition-colors ${
              selectedCategory === cat.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Rendu de la galerie */}
      {loading ? (
        <div className="text-center py-12 text-gray-500 font-medium">
          Chargement des réussites depuis le serveur...
        </div>
      ) : exhibits.length === 0 ? (
        <div className="text-center py-12 text-gray-500 font-medium">
          Aucune réussite trouvée pour cette catégorie.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exhibits.map((item) => (
            <AchievementCard key={item.id} achievement={item as any} />
          ))}
        </div>
      )}
    </div>
  );
};