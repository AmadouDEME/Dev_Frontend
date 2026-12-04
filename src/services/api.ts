// src/services/api.ts

const API_BASE_URL = 'http://localhost:5000/api';

export interface Exhibit {
  id: string;
  title: string;
  year: number;
  category: 'sante' | 'education' | 'science' | 'mystere';
  description: string;
}

export async function getExhibits(category?: string): Promise<Exhibit[]> {
  try {
    const url = category 
      ? `${API_BASE_URL}/exhibits?category=${encodeURIComponent(category)}` 
      : `${API_BASE_URL}/exhibits`;
      
    const response = await fetch(url);
    if (!response.ok) throw new Error('Erreur réseau lors de la récupération des œuvres');
    return await response.json();
  } catch (error) {
    console.error('Erreur getExhibits:', error);
    return [];
  }
}