# Weather Forecast & Disaster Report Web App

Aplikasi web full-stack untuk prakiraan cuaca dan laporan bencana dengan sistem subscription dan transaksi.

## 🚀 Teknologi

### Backend
- Node.js
- Express.js
- Sequelize ORM (MySQL)
- JWT Authentication
- Multer (File Upload)
- Bcrypt
- Helmet & CORS

### Frontend
- React.js (Vite)
- Redux Toolkit
- Axios
- TailwindCSS
- React Router DOM

## 📋 Fitur

- ✅ Autentikasi JWT (Register, Login)
- ✅ Role-based access (User, Admin)
- ✅ Subscription system (Free, Premium)
- ✅ Weather forecast dengan quota system
- ✅ Disaster report CRUD
- ✅ Top up saldo
- ✅ Upgrade ke premium
- ✅ Admin dashboard untuk kelola tipe bencana dan transaksi
- ✅ File upload untuk icon dan gambar laporan
- ✅ Pagination untuk semua list

## 🗄️ Database

- MySQL dengan Sequelize ORM

## 📦 Instalasi

### Backend

1. Masuk ke folder backend:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Buat file `.env` dari `.env.example`:
```bash
cp .env.example .env
```

4. Edit file `.env` dengan konfigurasi database dan API key Anda:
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

5. Buat database MySQL:
```sql
CREATE DATABASE weather_disaster_db;
```

6. Jalankan migrations:
```bash
npm run migrate
```

7. Jalankan seeders:
```bash
npm run seed
```

8. Jalankan server:
```bash
npm run dev
```

Server backend akan berjalan di `http://localhost:5000`

### Frontend

1. Masuk ke folder frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Buat file `.env` dari `.env.example`:
```bash
cp .env.example .env
```

4. Edit file `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

5. Jalankan development server:
```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`

## 👤 Default Admin Account

Setelah menjalankan seeders:
- Username: `admin`
- Password: `admin123`

## 📝 API Documentation

Lihat `API_DOCUMENTATION.md` untuk dokumentasi lengkap API.

## 🔐 Endpoints Utama

### Public
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login user
- `GET /api/disaster-types` - List tipe bencana (public)

### Protected (User)
- `GET /api/auth/me` - Get current user
- `GET /api/weather?city=Jakarta` - Get weather forecast
- `GET /api/reports` - List reports (own reports)
- `POST /api/reports` - Create report
- `PUT /api/reports/:id` - Update report
- `DELETE /api/reports/:id` - Delete report
- `POST /api/transactions/topup` - Top up saldo
- `POST /api/transactions/upgrade` - Upgrade to premium
- `GET /api/transactions` - List transactions (own transactions)

### Protected (Admin)
- Semua endpoint user +
- `POST /api/disaster-types` - Create disaster type
- `PUT /api/disaster-types/:id` - Update disaster type
- `DELETE /api/disaster-types/:id` - Delete disaster type
- `GET /api/reports` - List all reports
- `GET /api/transactions` - List all transactions

## 📁 Struktur Folder

```
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middlewares/     # Auth middlewares
│   ├── models/          # Sequelize models
│   ├── routes/          # API routes
│   ├── services/        # Business logic services
│   ├── utils/           # Utility functions
│   ├── migrations/      # Database migrations
│   └── seeders/         # Database seeders
├── uploads/
│   ├── icons/           # Disaster type icons
│   └── reports/         # Report images
├── server.js            # Entry point
└── package.json

frontend/
├── src/
│   ├── api/             # API calls
│   ├── components/      # React components
│   ├── pages/           # Page components
│   ├── store/           # Redux store & slices
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point
└── package.json
```

## 🔑 Fitur Quota System

- **Free User:** 10 requests/hari (reset setiap hari)
- **Premium User:** Unlimited (999999 quota)

Quota di-reset otomatis setiap hari berdasarkan `quota_reset_date`.

## 💳 Sistem Transaksi

1. **Top Up:** User dapat top up saldo
2. **Upgrade Premium:** User dapat upgrade ke premium dengan biaya yang ditentukan di `.env` (default: 50000)

Semua transaksi dicatat di tabel `transactions`.

## 🎨 UI Features

- Responsive design dengan TailwindCSS
- Toast notifications untuk feedback
- Modal untuk forms
- Pagination untuk semua list
- Image upload dengan preview
- Protected routes dengan React Router

## 📄 License

MIT

