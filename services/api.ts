import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('kb_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const login = (credentials: any) => api.post('/auth/login', credentials);
export const register = (data: any) => api.post('/auth/register', data);
export const getMe = () => api.get('/auth/me');
export const getUsers = () => api.get('/auth/users');

// Articles
export const getArticles = () => api.get('/articles');
export const getArticleById = (id: number | string) => api.get(`/articles/${id}`);
export const createArticle = (data: any) => {
  if (data instanceof FormData) {
    return api.post('/articles', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }
  return api.post('/articles', data);
};
export const updateArticle = (id: number | string, data: any) => api.put(`/articles/${id}`, data);
export const deleteArticle = (id: number | string) => api.delete(`/articles/${id}`);

// Categories
export const getCategories = () => api.get('/categories');
export const createCategory = (data: any) => api.post('/categories', data);
export const deleteCategory = (id: number | string) => api.delete(`/categories/${id}`);

export default api;
