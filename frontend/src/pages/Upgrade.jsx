import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUser } from '../store/slices/authSlice';
import { transactionApi } from '../api/transactionApi';

const Upgrade = () => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const premiumPrice = 50000; // Should match backend .env

  const handleUpgrade = async () => {
    if (user?.subscription === 'premium') {
      alert('Anda sudah memiliki akun premium');
      return;
    }

    if (user?.saldo < premiumPrice) {
      alert(`Saldo tidak cukup. Dibutuhkan Rp ${premiumPrice.toLocaleString('id-ID')}`);
      return;
    }

    if (!window.confirm(`Apakah Anda yakin ingin upgrade ke premium seharga Rp ${premiumPrice.toLocaleString('id-ID')}?`)) {
      return;
    }

    setLoading(true);
    try {
      const response = await transactionApi.upgradePremium();
      dispatch(updateUser({
        subscription: response.data.user.subscription,
        saldo: response.data.user.saldo,
        weather_quota: response.data.user.weather_quota,
      }));
    } catch (error) {
      console.error('Upgrade error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (user?.subscription === 'premium') {
    return (
      <div className="px-4 py-6 sm:px-0 max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-6xl mb-4">⭐</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Anda Sudah Premium!</h1>
          <p className="text-gray-600">
            Nikmati akses unlimited ke semua fitur premium.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 sm:px-0 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Upgrade ke Premium</h1>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">⭐</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Fitur Premium</h2>
          <p className="text-4xl font-bold text-blue-600 mb-4">
            Rp {premiumPrice.toLocaleString('id-ID')}
          </p>
        </div>

        <ul className="space-y-3 mb-6">
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            <span>Weather quota unlimited</span>
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            <span>Akses penuh ke semua fitur</span>
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-2">✓</span>
            <span>Prioritas support</span>
          </li>
        </ul>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Saldo Anda:</span>
            <span className="font-semibold">Rp {user?.saldo?.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Harga Premium:</span>
            <span className="font-semibold">Rp {premiumPrice.toLocaleString('id-ID')}</span>
          </div>
          <hr className="my-2" />
          <div className="flex justify-between">
            <span className="font-semibold">Saldo Setelah Upgrade:</span>
            <span className={`font-bold ${(user?.saldo || 0) >= premiumPrice ? 'text-green-600' : 'text-red-600'}`}>
              Rp {((user?.saldo || 0) - premiumPrice).toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {(user?.saldo || 0) < premiumPrice && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              Saldo Anda tidak cukup. Silakan top up terlebih dahulu.
            </p>
          </div>
        )}

        <div className="flex gap-4">
          <button
            onClick={handleUpgrade}
            disabled={loading || (user?.saldo || 0) < premiumPrice}
            className="flex-1 px-4 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 disabled:opacity-50 font-medium"
          >
            {loading ? 'Memproses...' : 'Upgrade Sekarang'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Upgrade;

