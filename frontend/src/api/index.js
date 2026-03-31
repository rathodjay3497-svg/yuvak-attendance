import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats', { headers: getHeaders() }),
};

export const yuvaksApi = {
  getAll: (params) => api.get('/yuvaks/', { params, headers: getHeaders() }),
  getOne: (id) => api.get(`/yuvaks/${id}`, { headers: getHeaders() }),
  create: (data) => api.post('/yuvaks/', data, { headers: getHeaders() }),
  update: (id, data) => api.put(`/yuvaks/${id}`, data, { headers: getHeaders() }),
  delete: (id) => api.delete(`/yuvaks/${id}`, { headers: getHeaders() }),
};

export const eventsApi = {
  getAll: (status) => api.get('/events/', { params: { status }, headers: getHeaders() }),
  getOne: (id) => api.get(`/events/${id}`, { headers: getHeaders() }),
  create: (data) => api.post('/events/', data, { headers: getHeaders() }),
  update: (id, data) => api.put(`/events/${id}`, data, { headers: getHeaders() }),
  delete: (id) => api.delete(`/events/${id}`, { headers: getHeaders() }),
};

export const attendanceApi = {
  submit: (data) => api.post('/attendance/submit', data, { headers: getHeaders() }),
  getEventSummary: (eventId) => api.get(`/attendance/event/${eventId}`, { headers: getHeaders() }),
  getYuvakHistory: (yuvakId) => api.get(`/attendance/yuvak/${yuvakId}`, { headers: getHeaders() }),
};

export const usersApi = {
  getMe: () => api.get('/users/me', { headers: getHeaders() }),
  login: (data) => api.post('/users/login', data),
  signup: (data) => api.post('/users/signup', data),
};
