
// src/common/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('x-auth-token');
  if (token) config.headers['x-auth-token'] = token;
  return config;
}, (error) => Promise.reject(error));

export default api;