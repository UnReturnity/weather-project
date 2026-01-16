import { checkAndUpdateQuota } from '../utils/quota.js';
import { getWeatherData } from '../services/weatherService.js';

export const getWeather = async (req, res, next) => {
  try {
    const { city } = req.query;
    const userId = req.user.id;

    if (!city) {
      return res.status(400).json({
        status: 'error',
        message: 'Parameter city harus diisi',
      });
    }

    // Check and update quota
    const quotaCheck = await checkAndUpdateQuota(userId);

    if (!quotaCheck.hasQuota) {
      return res.status(403).json({
        status: 'error',
        message: 'Quota cuaca Anda telah habis. Silakan upgrade ke premium untuk quota unlimited.',
        remaining: 0,
      });
    }

    // Get weather data
    const weatherData = await getWeatherData(city);

    res.json({
      status: 'success',
      data: {
        ...weatherData,
        remaining_quota: quotaCheck.remaining,
      },
    });
  } catch (error) {
    next(error);
  }
};

