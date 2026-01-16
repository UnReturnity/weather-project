import api from './axios';
import toast from 'react-hot-toast';

export const weatherApi = {
  getWeather: async (city) => {
    try {
      const response = await api.get('/weather', { params: { city } });
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal mengambil data cuaca');
      throw error;
    }
  },
};

