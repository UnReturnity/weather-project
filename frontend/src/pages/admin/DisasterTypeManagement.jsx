import { useState, useEffect } from 'react';
import { disasterTypeApi } from '../../api/disasterTypeApi';
import { getImageUrl } from '../../utils/config';

const DisasterTypeManagement = () => {
  const [disasterTypes, setDisasterTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingType, setEditingType] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: null,
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [iconErrors, setIconErrors] = useState(new Set());

  useEffect(() => {
    fetchDisasterTypes();
  }, [page, search]);

  const fetchDisasterTypes = async () => {
    setLoading(true);
    try {
      const response = await disasterTypeApi.getAll(page, 10, search);
      setDisasterTypes(response.data.disaster_types);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {
      console.error('Error fetching disaster types:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (type) => {
    setEditingType(type);
    setFormData({
      name: type.name,
      description: type.description || '',
      icon: null,
    });
    setErrors({});
    if (type.icon) {
      setPreviewImage(getImageUrl(type.icon));
    }
    setShowModal(true);
  };

  const handleCreate = () => {
    setEditingType(null);
    setFormData({ name: '', description: '', icon: null });
    // Cleanup preview URL if exists
    if (previewImage && previewImage.startsWith('blob:')) {
      URL.revokeObjectURL(previewImage);
    }
    setPreviewImage(null);
    setErrors({});
    setShowModal(true);
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nama tipe bencana harus diisi';
    } else if (formData.name.length > 100) {
      newErrors.name = 'Nama maksimal 100 karakter';
    }
    
    if (formData.description && formData.description.length > 5000) {
      newErrors.description = 'Deskripsi maksimal 5000 karakter';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    try {
      const updatedId = editingType?.id;
      if (editingType) {
        await disasterTypeApi.update(editingType.id, formData);
      } else {
        await disasterTypeApi.create(formData);
      }
      // Cleanup preview URL
      if (previewImage && previewImage.startsWith('blob:')) {
        URL.revokeObjectURL(previewImage);
      }
      setShowModal(false);
      setErrors({});
      setPreviewImage(null);
      // Remove error for updated disaster type if it exists
      if (updatedId) {
        setIconErrors((prev) => {
          const newSet = new Set(prev);
          newSet.delete(updatedId);
          return newSet;
        });
      }
      // Refresh data
      await fetchDisasterTypes();
    } catch (error) {
      console.error('Error saving disaster type:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus tipe bencana ini?')) {
      try {
        await disasterTypeApi.delete(id);
        fetchDisasterTypes();
      } catch (error) {
        console.error('Error deleting disaster type:', error);
      }
    }
  };

  const handleIconError = (typeId) => {
    setIconErrors((prev) => new Set(prev).add(typeId));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/svg+xml', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        setErrors({ ...errors, icon: 'Format file tidak didukung. Gunakan: JPEG, PNG, GIF, SVG, atau WebP' });
        return;
      }
      
      // Validate file size (5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        setErrors({ ...errors, icon: 'Ukuran file maksimal 5MB' });
        return;
      }
      
      // Cleanup old preview URL if exists
      if (previewImage && previewImage.startsWith('blob:')) {
        URL.revokeObjectURL(previewImage);
      }
      
      setFormData({ ...formData, icon: file });
      setPreviewImage(URL.createObjectURL(file));
      setErrors({ ...errors, icon: '' });
    }
  };

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Kelola Tipe Bencana</h1>
        <button
          onClick={handleCreate}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + Tambah Tipe Bencana
        </button>
      </div>

      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Cari tipe bencana..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {loading ? (
        <div className="text-center py-8">Memuat...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {disasterTypes.map((type) => {
              const iconUrl = type.icon ? getImageUrl(type.icon) : null;
              const hasIconError = iconErrors.has(type.id);
              const showPlaceholder = !iconUrl || hasIconError;

              return (
                <div key={type.id} className="bg-white rounded-lg shadow p-6">
                  <div className="w-full h-32 bg-gray-100 flex items-center justify-center mb-4 rounded relative overflow-hidden">
                    {!showPlaceholder && iconUrl && (
                      <img
                        src={iconUrl}
                        alt={type.name}
                        className="w-full h-full object-contain"
                        onError={() => handleIconError(type.id)}
                      />
                    )}
                    {showPlaceholder && (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-gray-400 text-sm">Tidak ada icon</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{type.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{type.description}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(type)}
                      className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(type.id)}
                      className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 border rounded disabled:opacity-50"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-4">
              {editingType ? 'Edit Tipe Bencana' : 'Tambah Tipe Bencana'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nama *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) {
                      setErrors({ ...errors, name: '' });
                    }
                  }}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Masukkan nama tipe bencana"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Deskripsi
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value });
                    if (errors.description) {
                      setErrors({ ...errors, description: '' });
                    }
                  }}
                  rows="3"
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Masukkan deskripsi (opsional)"
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  {formData.description.length}/5000 karakter
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Icon
                </label>
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/gif,image/svg+xml,image/webp"
                  onChange={handleImageChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.icon ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.icon && (
                  <p className="mt-1 text-sm text-red-600">{errors.icon}</p>
                )}
                {previewImage && (
                  <img
                    src={previewImage}
                    alt="Preview"
                    className="mt-2 w-full h-32 object-contain rounded-lg"
                  />
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Format: JPEG, PNG, GIF, SVG, WebP. Maksimal 5MB
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisasterTypeManagement;

