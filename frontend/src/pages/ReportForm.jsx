import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { reportApi } from '../api/reportApi';
import { disasterTypeApi } from '../api/disasterTypeApi';
import { getImageUrl } from '../utils/config';

const ReportForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    disaster_type_id: '',
    location: '',
    description: '',
    image: null,
  });
  const [disasterTypes, setDisasterTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchDisasterTypes();
    if (isEdit) {
      fetchReport();
    }
  }, [id]);

  const fetchDisasterTypes = async () => {
    try {
      const response = await disasterTypeApi.getAll(1, 100);
      setDisasterTypes(response.data.disaster_types);
    } catch (error) {
      console.error('Error fetching disaster types:', error);
    }
  };

  const fetchReport = async () => {
    try {
      const response = await reportApi.getById(id);
      const report = response.data.report;
      setFormData({
        disaster_type_id: report.disasterTypeId,
        location: report.location,
        description: report.description || '',
        image: null,
      });
      if (report.image) {
        setPreviewImage(getImageUrl(report.image));
      }
    } catch (error) {
      console.error('Error fetching report:', error);
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.disaster_type_id) {
      newErrors.disaster_type_id = 'Tipe bencana harus dipilih';
    }
    
    if (!formData.location.trim()) {
      newErrors.location = 'Lokasi harus diisi';
    } else if (formData.location.length > 255) {
      newErrors.location = 'Lokasi maksimal 255 karakter';
    }
    
    if (formData.description && formData.description.length > 5000) {
      newErrors.description = 'Deskripsi maksimal 5000 karakter';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        setErrors({ ...errors, image: 'Format file tidak didukung. Gunakan: JPEG, PNG, GIF, atau WebP' });
        return;
      }
      
      // Validate file size (10MB)
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        setErrors({ ...errors, image: 'Ukuran file maksimal 10MB' });
        return;
      }
      
      setFormData({ ...formData, image: file });
      setPreviewImage(URL.createObjectURL(file));
      setErrors({ ...errors, image: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    setLoading(true);

    try {
      if (isEdit) {
        await reportApi.update(id, formData);
      } else {
        await reportApi.create(formData);
      }
      navigate('/reports');
    } catch (error) {
      console.error('Error saving report:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6 sm:px-0 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        {isEdit ? 'Edit Laporan' : 'Buat Laporan Baru'}
      </h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tipe Bencana *
          </label>
          <select
            name="disaster_type_id"
            value={formData.disaster_type_id}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.disaster_type_id ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Pilih Tipe Bencana</option>
            {disasterTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
          {errors.disaster_type_id && (
            <p className="mt-1 text-sm text-red-600">{errors.disaster_type_id}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Lokasi *
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.location ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Masukkan lokasi bencana"
          />
          {errors.location && (
            <p className="mt-1 text-sm text-red-600">{errors.location}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Deskripsi
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.description ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Deskripsi lengkap tentang bencana..."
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
            Gambar
          </label>
          <input
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
            onChange={handleImageChange}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.image ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.image && (
            <p className="mt-1 text-sm text-red-600">{errors.image}</p>
          )}
          {previewImage && (
            <img
              src={previewImage}
              alt="Preview"
              className="mt-2 w-full h-64 object-cover rounded-lg"
            />
          )}
          <p className="mt-1 text-xs text-gray-500">
            Format: JPEG, PNG, GIF, WebP. Maksimal 10MB
          </p>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Menyimpan...' : isEdit ? 'Update Laporan' : 'Buat Laporan'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/reports')}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReportForm;

