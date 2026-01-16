import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../store/slices/authSlice';
import { weatherApi } from '../api/weatherApi';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const validate = () => {
    const newErrors = {};
    
    if (!city.trim()) {
      newErrors.city = 'Nama kota harus diisi';
    } else if (city.length < 2) {
      newErrors.city = 'Nama kota minimal 2 karakter';
    } else if (!/^[a-zA-Z\s]+$/.test(city.trim())) {
      newErrors.city = 'Nama kota hanya boleh huruf dan spasi';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      const response = await weatherApi.getWeather(city);
      setWeatherData(response.data);
      // Update user quota in store if returned
      if (response.data.remaining_quota !== undefined) {
        dispatch(updateUser({ weather_quota: response.data.remaining_quota }));
      }
    } catch (error) {
      console.error('Weather fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Prakiraan Cuaca</h1>
        <p className="mt-2 text-gray-600">
          Quota tersisa: {user?.weather_quota === 999999 ? 'Unlimited' : user?.weather_quota || 0}
        </p>
      </div>

      <form onSubmit={handleSearch} className="mb-6">
        <div className="space-y-2">
          <div className="flex gap-2">
            <div className="flex-1">
              <input
                type="text"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  if (errors.city) {
                    setErrors({ ...errors, city: '' });
                  }
                }}
                placeholder="Masukkan nama kota..."
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.city ? 'border-red-500' : 'border-gray-300'
                }`}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Mencari...' : 'Cari'}
            </button>
          </div>
          {errors.city && (
            <p className="text-sm text-red-600">{errors.city}</p>
          )}
        </div>
      </form>

      {weatherData && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              {weatherData.city}, {weatherData.country}
            </h2>
            {weatherData.icon && (
              <img
                src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`}
                alt="Weather icon"
                className="w-20 h-20"
              />
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Suhu</p>
              <p className="text-3xl font-bold text-blue-600">{weatherData.temp}°C</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Kelembaban</p>
              <p className="text-3xl font-bold text-green-600">{weatherData.humidity}%</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Kecepatan Angin</p>
              <p className="text-3xl font-bold text-purple-600">{weatherData.wind_speed} m/s</p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-lg text-gray-700 capitalize">{weatherData.description}</p>
          </div>

          {weatherData.remaining_quota !== undefined && (
            <div className="mt-4 p-3 bg-gray-100 rounded">
              <p className="text-sm text-gray-600">
                Quota tersisa: {weatherData.remaining_quota === 999999 ? 'Unlimited' : weatherData.remaining_quota}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Weather;

