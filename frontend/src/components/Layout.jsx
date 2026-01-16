import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';

const Layout = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link to="/dashboard" className="flex items-center px-2 py-2 text-xl font-bold">
                🌤️ Weather & Disaster
              </Link>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-blue-300 text-sm font-medium"
                >
                  Dashboard
                </Link>
                <Link
                  to="/weather"
                  className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-blue-300 text-sm font-medium"
                >
                  Cuaca
                </Link>
                <Link
                  to="/reports"
                  className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-blue-300 text-sm font-medium"
                >
                  Laporan
                </Link>
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-blue-300 text-sm font-medium"
                  >
                    Admin
                  </Link>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm">
                <span className="font-medium">{user?.username}</span>
                <span className="ml-2 px-2 py-1 bg-blue-500 rounded text-xs">
                  {user?.subscription === 'premium' ? '⭐ Premium' : 'Free'}
                </span>
                <span className="ml-2 text-xs">Saldo: Rp {user?.saldo?.toLocaleString('id-ID')}</span>
              </div>
              <Link
                to="/topup"
                className="px-3 py-2 bg-blue-500 hover:bg-blue-700 rounded text-sm"
              >
                Top Up
              </Link>
              <button
                onClick={handleLogout}
                className="px-3 py-2 bg-red-500 hover:bg-red-700 rounded text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

