import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (email, password, name) => api.post('/auth/register', { email, password, name })
};

export const pastoralsService = {
  getAll: () => api.get('/pastorals'),
  getById: (id) => api.get(`/pastorals/${id}`),
  create: (data) => api.post('/pastorals', data),
  update: (id, data) => api.put(`/pastorals/${id}`, data),
  delete: (id) => api.delete(`/pastorals/${id}`),
  addCoordinator: (pastoral_id, data) => api.post(`/pastorals/${pastoral_id}/coordinators`, data),
  updateCoordinator: (pastoral_id, coordinator_id, data) => 
    api.put(`/pastorals/${pastoral_id}/coordinators/${coordinator_id}`, data),
  deleteCoordinator: (pastoral_id, coordinator_id) => 
    api.delete(`/pastorals/${pastoral_id}/coordinators/${coordinator_id}`)
};

export const newsService = {
  getAll: () => api.get('/news'),
  getById: (id) => api.get(`/news/${id}`),
  create: (data) => api.post('/news', data),
  update: (id, data) => api.put(`/news/${id}`, data),
  delete: (id) => api.delete(`/news/${id}`)
};

export const galleryService = {
  getAllAlbums: () => api.get('/gallery/albums'),
  getByCategory: (category) => api.get(`/gallery/category/${category}`),
  createAlbum: (data) => api.post('/gallery/albums', data),
  addImage: (album_id, data) => api.post(`/gallery/albums/${album_id}/images`, data),
  deleteImage: (image_id) => api.delete(`/gallery/images/${image_id}`),
  deleteAlbum: (album_id) => api.delete(`/gallery/albums/${album_id}`)
};

export const pagesService = {
  getBySlug: (slug) => api.get(`/pages/${slug}`),
  updateBySlug: (slug, data) => api.put(`/pages/${slug}`, data),
  getServiceTimes: () => api.get('/pages/service-times/all'),
  updateServiceTimes: (data) => api.put('/pages/service-times/all', data)
};

export default api;
