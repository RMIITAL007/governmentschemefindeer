import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import api from '../services/api';

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deviceId] = useState(() => {
    let id = localStorage.getItem('deviceId');
    if (!id) {
      id = uuidv4();
      localStorage.setItem('deviceId', id);
    }
    return id;
  });

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/favorites?deviceId=${deviceId}`);
      setFavorites(response.data.data || []);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (schemeId, schemeName) => {
    const isFavorited = favorites.some(fav => 
      fav._id === schemeId || fav.schemeId === schemeId
    );

    try {
      if (isFavorited) {
        await api.post('/favorites/remove', { schemeId, deviceId });
        setFavorites(favorites.filter(fav => fav._id !== schemeId && fav.schemeId !== schemeId));
      } else {
        await api.post('/favorites/add', { schemeId, deviceId, schemeName });
        await loadFavorites();
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const isFavorited = (schemeId) => {
    return favorites.some(fav => fav._id === schemeId || fav.schemeId === schemeId);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, loading, toggleFavorite, isFavorited, deviceId }}>
      {children}
    </FavoritesContext.Provider>
  );
};
