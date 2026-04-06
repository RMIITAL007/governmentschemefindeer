import api from './api';

export const schemeService = {
  getAllSchemes: () => api.get('/schemes'),
  
  getSchemeById: (id) => api.get(`/schemes/${id}`),

  aiFillProfile: (prompt) =>
    api.post('/schemes/ai-fill', { prompt }),
  
  findEligibleSchemes: (userProfile) => 
    api.post('/schemes/find-eligible', userProfile),
  
  searchSchemes: (query) => 
    api.get('/schemes/search', { params: { query } }),
  
  filterByState: (state) => 
    api.get('/schemes/filter/state', { params: { state } }),
  
  filterByCategory: (category) => 
    api.get('/schemes/filter/category', { params: { category } }),
  
  getStats: () => api.get('/schemes/stats/overview'),
};

export const favoriteService = {
  getFavorites: (deviceId) => 
    api.get('/favorites', { params: { deviceId } }),
  
  addFavorite: (schemeId, deviceId) => 
    api.post('/favorites/add', { schemeId, deviceId }),
  
  removeFavorite: (schemeId, deviceId) => 
    api.post('/favorites/remove', { schemeId, deviceId }),
  
  isFavorited: (schemeId, deviceId) => 
    api.get('/favorites/check', { params: { schemeId, deviceId } }),
};
