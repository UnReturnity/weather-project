import { User } from '../models/index.js';

export const checkAndUpdateQuota = async (userId) => {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new Error('User tidak ditemukan');
  }

  // Premium users have unlimited quota
  if (user.subscription === 'premium') {
    return { hasQuota: true, remaining: 999999 };
  }

  // Check if quota needs to be reset (new day)
  const now = new Date();
  const resetDate = user.quota_reset_date ? new Date(user.quota_reset_date) : null;

  if (!resetDate || now.toDateString() !== resetDate.toDateString()) {
    // Reset quota for new day
    user.weather_quota = 10;
    user.quota_reset_date = now;
    await user.save();
    return { hasQuota: true, remaining: 10 };
  }

  // Check if quota is available
  if (user.weather_quota <= 0) {
    return { hasQuota: false, remaining: 0 };
  }

  // Decrement quota
  user.weather_quota -= 1;
  await user.save();

  return { hasQuota: true, remaining: user.weather_quota };
};

