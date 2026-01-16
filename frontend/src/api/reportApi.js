import api from './axios';
import toast from 'react-hot-toast';

export const reportApi = {
  getAll: async (page = 1, limit = 10, search = '', disasterTypeId = '') => {
    try {
      const params = { page, limit };
      if (search) params.search = search;
      if (disasterTypeId) params.disaster_type_id = disasterTypeId;
      const response = await api.get('/reports', { params });
      return response.data;
    } catch (error) {
      toast.error('Gagal mengambil data laporan');
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/reports/${id}`);
      return response.data;
    } catch (error) {
      toast.error('Gagal mengambil detail laporan');
      throw error;
    }
  },

  create: async (data) => {
    try {
      const formData = new FormData();
      formData.append('disaster_type_id', data.disaster_type_id);
      formData.append('location', data.location);
      formData.append('description', data.description || '');
      if (data.image) {
        formData.append('image', data.image);
      }

      const response = await api.post('/reports', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      toast.success('Laporan berhasil dibuat');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal membuat laporan');
      throw error;
    }
  },

  update: async (id, data) => {
    try {
      const formData = new FormData();
      formData.append('disaster_type_id', data.disaster_type_id);
      formData.append('location', data.location);
      formData.append('description', data.description || '');
      if (data.image) {
        formData.append('image', data.image);
      }

      const response = await api.put(`/reports/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      toast.success('Laporan berhasil diperbarui');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal memperbarui laporan');
      throw error;
    }
  },

  delete: async (id) => {
    try {
      await api.delete(`/reports/${id}`);
      toast.success('Laporan berhasil dihapus');
    } catch (error) {
      toast.error('Gagal menghapus laporan');
      throw error;
    }
  },
};

