# Environment Variables Setup

## Backend `.env` File

Create a `.env` file in the `backend/` directory with the following content:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=weather_disaster_db
DB_PORT=3306
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-characters
OPENWEATHER_API_KEY=your_openweather_api_key_here
PREMIUM_PRICE=50000
```

### Backend Environment Variables Explained:

- `PORT` - Port for the backend server (default: 5000)
- `DB_HOST` - MySQL database host (default: localhost)
- `DB_USER` - MySQL database username
- `DB_PASS` - MySQL database password
- `DB_NAME` - MySQL database name
- `DB_PORT` - MySQL database port (default: 3306)
- `JWT_SECRET` - Secret key for JWT token signing (use a strong random string)
- `OPENWEATHER_API_KEY` - API key from OpenWeatherMap (get from https://openweathermap.org/api)
- `PREMIUM_PRICE` - Price for premium upgrade in IDR (default: 50000)

## Frontend `.env` File

Create a `.env` file in the `frontend/` directory with the following content:

```env
VITE_API_URL=http://localhost:5000/api
```

### Frontend Environment Variables Explained:

- `VITE_API_URL` - Base URL for the backend API

## Getting OpenWeatherMap API Key

1. Go to https://openweathermap.org/api
2. Sign up for a free account
3. Navigate to API keys section
4. Generate a new API key
5. Copy the key and paste it in your backend `.env` file

**Note:** Free tier allows 1000 API calls per day.

## Security Notes

- **Never commit `.env` files to version control**
- Use strong, random strings for `JWT_SECRET` (minimum 32 characters)
- Keep your API keys private
- Use different `.env` files for development and production
- Rotate secrets regularly in production

