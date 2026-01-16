import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Selamat datang, {user?.username}!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Subscription</p>
              <p className="text-2xl font-bold text-gray-900">
                {user?.subscription === 'premium' ? '⭐ Premium' : 'Free'}
              </p>
            </div>
            {user?.subscription !== 'premium' && (
              <Link
                to="/upgrade"
                className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
              >
                Upgrade
              </Link>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div>
            <p className="text-sm font-medium text-gray-600">Saldo</p>
            <p className="text-2xl font-bold text-gray-900">
              Rp {user?.saldo?.toLocaleString('id-ID')}
            </p>
          </div>
          <Link
            to="/topup"
            className="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
          >
            Top Up
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div>
            <p className="text-sm font-medium text-gray-600">Weather Quota</p>
            <p className="text-2xl font-bold text-gray-900">
              {user?.weather_quota === 999999 ? 'Unlimited' : user?.weather_quota || 0}
            </p>
          </div>
        </div>

        <Link
          to="/weather"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center">
            <div className="text-4xl mr-4">🌤️</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Cek Cuaca</h3>
              <p className="text-sm text-gray-600">Lihat prakiraan cuaca untuk kota Anda</p>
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
              <h3 className="text-lg font-semibold text-gray-900">Laporan Bencana</h3>
              <p className="text-sm text-gray-600">Lihat atau buat laporan bencana</p>
            </div>
          </div>
        </Link>

        <Link
          to="/reports/new"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center">
            <div className="text-4xl mr-4">➕</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Buat Laporan Baru</h3>
              <p className="text-sm text-gray-600">Laporkan bencana yang terjadi</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;

