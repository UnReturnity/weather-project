# Backend - Weather Forecast & Disaster Report

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example` and configure:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=weather_disaster_db
DB_PORT=3306
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
OPENWEATHER_API_KEY=your-openweather-api-key
PREMIUM_PRICE=50000
```

3. Create MySQL database:
```sql
CREATE DATABASE weather_disaster_db;
```

4. Run migrations:
```bash
npm run migrate
```

5. Run seeders:
```bash
npm run seed
```

6. Start server:
```bash
npm run dev
```

## API Endpoints

See main `README.md` or `API_DOCUMENTATION.md` for full API documentation.

## Default Admin

After seeding:
- Username: `admin`
- Password: `admin123`

