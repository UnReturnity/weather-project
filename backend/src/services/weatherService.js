import axios from 'axios';

export const getWeatherData = async (city) => {
  try {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=id`;

    const response = await axios.get(url);

    return {
      temp: response.data.main.temp,
      humidity: response.data.main.humidity,
      wind_speed: response.data.wind?.speed || 0,
      description: response.data.weather[0]?.description || '',
      icon: response.data.weather[0]?.icon || '',
      city: response.data.name,
      country: response.data.sys?.country || '',
    };
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error('Kota tidak ditemukan');
    }
    if (error.response?.status === 401) {
      throw new Error('API key tidak valid');
    }
    throw new Error('Gagal mengambil data cuaca');
  }
};

