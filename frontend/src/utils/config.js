// Backend base URL for API and static files
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const BACKEND_BASE_URL = API_URL.replace('/api', '');

export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  // If imagePath already starts with http, return as is
  if (imagePath.startsWith('http')) return imagePath;
  // Otherwise, prepend backend base URL
  return `${BACKEND_BASE_URL}${imagePath}`;
};

export { BACKEND_BASE_URL, API_URL };

