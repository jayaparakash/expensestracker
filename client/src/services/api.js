import axios from 'axios';

export const TOKEN_KEY = 'token';

// One shared Axios instance for the whole app
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Attach the JWT to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// If the token is invalid/expired, tell the app to log out
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem(TOKEN_KEY)) {
      localStorage.removeItem(TOKEN_KEY);
      window.dispatchEvent(new Event('auth:logout'));
    }
    return Promise.reject(error);
  }
);

// Turn any Axios error into a readable message for toasts
export const getErrorMessage = (error) =>
  error.response?.data?.message ||
  (error.request && !error.response ? 'Cannot reach the server. Is the API running?' : null) ||
  error.message ||
  'Something went wrong';

export const authAPI = {
  register: (data) => api.post('/auth/register', data).then((res) => res.data),
  login: (data) => api.post('/auth/login', data).then((res) => res.data),
  me: () => api.get('/auth/me').then((res) => res.data),
};

export const transactionAPI = {
  getAll: (params) => api.get('/transactions', { params }).then((res) => res.data),
  create: (data) => api.post('/transactions', data).then((res) => res.data),
  update: (id, data) => api.put(`/transactions/${id}`, data).then((res) => res.data),
  remove: (id) => api.delete(`/transactions/${id}`).then((res) => res.data),
  summary: () => api.get('/transactions/summary').then((res) => res.data),
};

export const userAPI = {
  updateBudget: (monthlyBudget) =>
    api.put('/users/budget', { monthlyBudget }).then((res) => res.data),
};

export default api;
