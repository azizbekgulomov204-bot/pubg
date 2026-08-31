import { useState, useEffect, useCallback } from 'react';

export function useFavorites(storageKey = 'pubg-hub-favorites') {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(favorites));
    } catch (e) {
      console.warn('Failed to save favorites:', e);
    }
  }, [favorites, storageKey]);

  const addFavorite = useCallback((item) => {
    setFavorites(prev => {
      if (prev.find(f => f.id === item.id)) return prev;
      return [...prev, item];
    });
  }, []);

  const removeFavorite = useCallback((itemId) => {
    setFavorites(prev => prev.filter(f => f.id !== itemId));
  }, []);

  const toggleFavorite = useCallback((item) => {
    setFavorites(prev => {
      const exists = prev.find(f => f.id === item.id);
      if (exists) return prev.filter(f => f.id !== item.id);
      return [...prev, item];
    });
  }, []);

  const isFavorite = useCallback((itemId) => {
    return favorites.some(f => f.id === itemId);
  }, [favorites]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  return { favorites, addFavorite, removeFavorite, toggleFavorite, isFavorite, clearFavorites };
}
