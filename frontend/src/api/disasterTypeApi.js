import api from './axios';
import toast from 'react-hot-toast';

export const disasterTypeApi = {
  getAll: async (page = 1, limit = 10, search = '') => {
    try {
      const params = { page, limit };
      if (search) params.search = search;
      const response = await api.get('/disaster-types', { params });
      return response.data;
    } catch (error) {
      toast.error('Gagal mengambil data tipe bencana');
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/disaster-types/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  create: async (data) => {
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('description', data.description || '');
      if (data.icon) {
        formData.append('icon', data.icon);
      }

      const response = await api.post('/disaster-types', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      toast.success('Tipe bencana berhasil dibuat');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal membuat tipe bencana');
      throw error;
    }
  },

  update: async (id, data) => {
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('description', data.description || '');
      if (data.icon) {
        formData.append('icon', data.icon);
      }

      const response = await api.put(`/disaster-types/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      toast.success('Tipe bencana berhasil diperbarui');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal memperbarui tipe bencana');
      throw error;
    }
  },

  delete: async (id) => {
    try {
      await api.delete(`/disaster-types/${id}`);
      toast.success('Tipe bencana berhasil dihapus');
    } catch (error) {
      toast.error('Gagal menghapus tipe bencana');
      throw error;
    }
  },
};

