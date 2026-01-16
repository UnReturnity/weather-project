import api from './axios';
import toast from 'react-hot-toast';

export const transactionApi = {
  getAll: async (page = 1, limit = 10, type = '') => {
    try {
      const params = { page, limit };
      if (type) params.type = type;
      const response = await api.get('/transactions', { params });
      return response.data;
    } catch (error) {
      toast.error('Gagal mengambil data transaksi');
      throw error;
    }
  },

  topUp: async (amount) => {
    try {
      const response = await api.post('/transactions/topup', { amount });
      toast.success('Top up berhasil');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal melakukan top up');
      throw error;
    }
  },

  upgradePremium: async () => {
    try {
      const response = await api.post('/transactions/upgrade');
      toast.success('Upgrade ke premium berhasil!');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal upgrade ke premium');
      throw error;
    }
  },
};

