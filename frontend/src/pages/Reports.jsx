import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { reportApi } from '../api/reportApi';
import { disasterTypeApi } from '../api/disasterTypeApi';
import { getImageUrl } from '../utils/config';

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [disasterTypes, setDisasterTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [disasterTypeFilter, setDisasterTypeFilter] = useState('');
  const [imageErrors, setImageErrors] = useState(new Set());
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchDisasterTypes();
  }, []);

  useEffect(() => {
    fetchReports();
  }, [page, search, disasterTypeFilter]);

  const fetchDisasterTypes = async () => {
    try {
      const response = await disasterTypeApi.getAll(1, 100);
      setDisasterTypes(response.data.disaster_types);
    } catch (error) {
      console.error('Error fetching disaster types:', error);
    }
  };

  const fetchReports = async () => {
    setLoading(true);
    try {
      const response = await reportApi.getAll(page, 10, search, disasterTypeFilter);
      setReports(response.data.reports);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus laporan ini?')) {
      try {
        await reportApi.delete(id);
        fetchReports();
      } catch (error) {
        console.error('Error deleting report:', error);
      }
    }
  };

  const handleImageError = (reportId) => {
    setImageErrors((prev) => new Set(prev).add(reportId));
  };

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Laporan Bencana</h1>
        <Link
          to="/reports/new"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + Buat Laporan Baru
        </Link>
      </div>

      <div className="mb-4 flex gap-4">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Cari laporan..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={disasterTypeFilter}
          onChange={(e) => {
            setDisasterTypeFilter(e.target.value);
            setPage(1);
          }}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Semua Tipe Bencana</option>
          {disasterTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-8">Memuat...</div>
      ) : reports.length === 0 ? (
        <div className="text-center py-8 text-gray-500">Tidak ada laporan</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report) => {
              const imageUrl = report.image ? getImageUrl(report.image) : null;
              const hasImageError = imageErrors.has(report.id);
              const showPlaceholder = !imageUrl || hasImageError;

              return (
                <div key={report.id} className="bg-white rounded-lg shadow overflow-hidden">
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center overflow-hidden relative">
                    {!showPlaceholder && imageUrl && (
                      <img
                        src={imageUrl}
                        alt={report.location}
                        className="w-full h-full object-cover"
                        onError={() => handleImageError(report.id)}
                      />
                    )}
                    {showPlaceholder && (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                        <span>Tidak ada gambar</span>
                      </div>
                    )}
                  </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                      {report.disasterType?.name}
                    </span>
                    {user?.role === 'admin' && (
                      <span className="text-xs text-gray-500">by {report.user?.username}</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{report.location}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{report.description}</p>
                  <div className="flex gap-2">
                    {(user?.role === 'admin' || report.userId === user?.id) && (
                      <>
                        <Link
                          to={`/reports/edit/${report.id}`}
                          className="flex-1 px-3 py-2 bg-blue-500 text-white text-center rounded hover:bg-blue-600 text-sm"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(report.id)}
                          className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                        >
                          Hapus
                        </button>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(report.created_at).toLocaleString('id-ID')}
                  </p>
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
    </div>
  );
};

export default Reports;

