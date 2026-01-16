import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUser } from '../store/slices/authSlice';
import { transactionApi } from '../api/transactionApi';

const TopUp = () => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const quickAmounts = [10000, 25000, 50000, 100000, 250000, 500000];

  const validate = () => {
    const newErrors = {};
    const amountNum = parseInt(amount);
    
    if (!amount) {
      newErrors.amount = 'Jumlah top up harus diisi';
    } else if (isNaN(amountNum) || amountNum <= 0) {
      newErrors.amount = 'Jumlah harus lebih dari 0';
    } else if (amountNum < 1000) {
      newErrors.amount = 'Jumlah minimum top up adalah Rp 1.000';
    } else if (amountNum > 100000000) {
      newErrors.amount = 'Jumlah maksimal top up adalah Rp 100.000.000';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      const response = await transactionApi.topUp(parseInt(amount));
      dispatch(updateUser({ saldo: response.data.user.saldo }));
      setAmount('');
    } catch (error) {
      console.error('Top up error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6 sm:px-0 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Top Up Saldo</h1>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="text-center mb-6">
          <p className="text-gray-600 mb-2">Saldo Saat Ini</p>
          <p className="text-4xl font-bold text-blue-600">
            Rp {user?.saldo?.toLocaleString('id-ID')}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Jumlah Top Up *
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (errors.amount) {
                  setErrors({ ...errors, amount: '' });
                }
              }}
              placeholder="Masukkan jumlah (min Rp 1.000)"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.amount ? 'border-red-500' : 'border-gray-300'
              }`}
              min="1000"
              step="1000"
            />
            {errors.amount && (
              <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              Minimum: Rp 1.000 | Maksimal: Rp 100.000.000
            </p>
          </div>

          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-2">Atau pilih jumlah cepat:</p>
            <div className="grid grid-cols-3 gap-2">
              {quickAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmount(amt.toString())}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-blue-50 hover:border-blue-500 text-sm"
                >
                  Rp {amt.toLocaleString('id-ID')}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
          >
            {loading ? 'Memproses...' : 'Top Up Sekarang'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TopUp;

