import api from './axios';
import toast from 'react-hot-toast';

export const authApi = {
  register: async (username, password) => {
    try {
      const response = await api.post('/auth/register', { username, password });
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal registrasi');
      throw error;
    }
  },

  login: async (username, password) => {
    try {
      const response = await api.post('/auth/login', { username, password });
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal login');
      throw error;
    }
  },

  getMe: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

