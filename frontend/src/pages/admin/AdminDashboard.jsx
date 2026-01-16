import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="px-4 py-6 sm:px-0">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          to="/admin/disaster-types"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center">
            <div className="text-4xl mr-4">🌋</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Kelola Tipe Bencana</h3>
              <p className="text-sm text-gray-600">Tambah, edit, atau hapus tipe bencana</p>
            </div>
          </div>
        </Link>

        <Link
          to="/admin/transactions"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center">
            <div className="text-4xl mr-4">💰</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Riwayat Transaksi</h3>
              <p className="text-sm text-gray-600">Lihat semua transaksi pengguna</p>
            </div>
          </div>
        </Link>

        <Link
          to="/reports"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center">
            <div className="text-4xl mr-4">📋</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Kelola Laporan</h3>
              <p className="text-sm text-gray-600">Lihat dan kelola semua laporan bencana</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;

