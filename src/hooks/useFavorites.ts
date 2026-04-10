import { useState } from 'react';
import { Cat } from '../types';

const STORAGE_KEY = 'cat-favorites';

function loadFromStorage(): Map<string, Cat> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Map();
    const arr: Cat[] = JSON.parse(raw);
    return new Map(arr.map((cat) => [cat.id, cat]));
  } catch {
    return new Map();
  }
}

function saveToStorage(map: Map<string, Cat>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...map.values()]));
}

export function useFavorites() {
  const [favMap, setFavMap] = useState<Map<string, Cat>>(() => loadFromStorage());

  const toggleFavorite = (cat: Cat) => {
    setFavMap((prev) => {
      const next = new Map(prev);
      if (next.has(cat.id)) {
        next.delete(cat.id);
      } else {
        next.set(cat.id, cat);
      }
      saveToStorage(next);
      return next;
    });
  };

  return {
    favoriteIds: new Set(favMap.keys()),
    favoriteCats: [...favMap.values()],
    toggleFavorite,
  };
}
