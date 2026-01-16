# Setup Guide - Weather Forecast & Disaster Report

## Prerequisites

1. **Node.js** (v16 or higher)
2. **MySQL** (v5.7 or higher)
3. **OpenWeatherMap API Key** (Get from https://openweathermap.org/api)

## Step-by-Step Setup

### 1. Clone/Download Project

```bash
# Project structure
.
├── backend/
├── frontend/
├── README.md
└── API_DOCUMENTATION.md
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create `.env` file in `backend/` directory:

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

Create MySQL database:

```sql
CREATE DATABASE weather_disaster_db;
```

Run migrations:

```bash
npm run migrate
```

Run seeders (creates admin user and sample disaster types):

```bash
npm run seed
```

Start backend server:

```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Setup Frontend

Open new terminal:

```bash
cd frontend
npm install
```

Create `.env` file in `frontend/` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend server:

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

### 4. Access Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## Default Accounts

After running seeders:

**Admin Account:**
- Username: `admin`
- Password: `admin123`

You can register new user accounts through the frontend.

## Testing

1. Register a new user account
2. Login with your account
3. Try weather forecast (needs OpenWeatherMap API key)
4. Create a disaster report
5. Top up saldo
6. Upgrade to premium (if saldo sufficient)

## Troubleshooting

### Database Connection Error
- Check MySQL is running
- Verify `.env` database credentials
- Ensure database `weather_disaster_db` exists

### OpenWeatherMap API Error
- Verify API key is correct in `.env`
- Check API key has active subscription
- Free tier: 1000 calls/day

### Migration/Seeder Errors
- Ensure database exists
- Check database user has proper permissions
- Try dropping and recreating database

### Frontend Can't Connect to Backend
- Verify backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Check CORS settings in backend

### Upload Directory Errors
- Backend will auto-create `uploads/icons` and `uploads/reports` directories
- If issues persist, manually create these folders in `backend/`

## Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Serve dist/ folder with your web server (nginx, apache, etc.)
```

## Notes

- JWT tokens expire after 24 hours
- Free users get 10 weather queries per day
- Premium users get unlimited weather queries
- File uploads are limited to 5MB (icons) and 10MB (reports)
- Supported image formats: jpeg, jpg, png, gif, svg, webp

