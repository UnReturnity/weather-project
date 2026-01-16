# Project Structure

## Backend Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js                 # Sequelize connection
│   │   └── database.js           # Sequelize CLI config
│   ├── controllers/
│   │   ├── authController.js     # Register, Login, GetMe
│   │   ├── weatherController.js  # Weather forecast
│   │   ├── disasterTypeController.js  # CRUD disaster types
│   │   ├── reportController.js   # CRUD reports
│   │   ├── transactionController.js   # Top up, Upgrade
│   │   └── userController.js     # User profile
│   ├── middlewares/
│   │   └── authUser.js           # JWT auth & admin check
│   ├── models/
│   │   ├── User.js               # User model
│   │   ├── DisasterType.js       # Disaster type model
│   │   ├── Report.js             # Report model
│   │   ├── Transaction.js        # Transaction model
│   │   └── index.js              # Model associations
│   ├── routes/
│   │   ├── authRoutes.js         # /api/auth/*
│   │   ├── weatherRoutes.js      # /api/weather/*
│   │   ├── disasterTypeRoutes.js # /api/disaster-types/*
│   │   ├── reportRoutes.js       # /api/reports/*
│   │   ├── transactionRoutes.js  # /api/transactions/*
│   │   └── userRoutes.js         # /api/users/*
│   ├── services/
│   │   └── weatherService.js     # OpenWeatherMap integration
│   ├── utils/
│   │   ├── upload.js             # Multer config for file uploads
│   │   └── quota.js              # Quota management logic
│   ├── migrations/
│   │   ├── 20240101000001-create-users.js
│   │   ├── 20240101000002-create-disaster-types.js
│   │   ├── 20240101000003-create-reports.js
│   │   └── 20240101000004-create-transactions.js
│   └── seeders/
│       ├── 20240101000001-seed-admin.js
│       └── 20240101000002-seed-disaster-types.js
├── uploads/
│   ├── icons/                    # Disaster type icons (auto-created)
│   └── reports/                  # Report images (auto-created)
├── server.js                     # Express app entry point
├── package.json
├── .sequelizerc                  # Sequelize CLI config
├── .env.example                  # Environment variables template
└── .gitignore
```

## Frontend Structure

```
frontend/
├── src/
│   ├── api/
│   │   ├── axios.js              # Axios instance with interceptors
│   │   ├── authApi.js            # Auth API calls
│   │   ├── weatherApi.js         # Weather API calls
│   │   ├── reportApi.js          # Report API calls
│   │   ├── disasterTypeApi.js    # Disaster type API calls
│   │   └── transactionApi.js     # Transaction API calls
│   ├── components/
│   │   └── Layout.jsx            # Main layout with navigation
│   ├── pages/
│   │   ├── Login.jsx             # Login page
│   │   ├── Register.jsx          # Register page
│   │   ├── Dashboard.jsx         # User dashboard
│   │   ├── Weather.jsx           # Weather forecast page
│   │   ├── Reports.jsx           # Reports list page
│   │   ├── ReportForm.jsx        # Create/Edit report form
│   │   ├── TopUp.jsx             # Top up saldo page
│   │   ├── Upgrade.jsx           # Upgrade premium page
│   │   └── admin/
│   │       ├── AdminDashboard.jsx
│   │       ├── DisasterTypeManagement.jsx
│   │       └── TransactionManagement.jsx
│   ├── store/
│   │   ├── store.js              # Redux store configuration
│   │   └── slices/
│   │       └── authSlice.js      # Auth state management
│   ├── App.jsx                   # Main app component with routing
│   ├── main.jsx                  # React entry point
│   └── index.css                 # TailwindCSS imports
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example
└── .gitignore
```

## Database Schema

### Users Table
- id (PK)
- username (UNIQUE)
- password (hashed)
- role (ENUM: user, admin)
- subscription (ENUM: free, premium)
- saldo (BIGINT)
- weather_quota (INT)
- quota_reset_date (DATE)
- created_at, updated_at

### Disaster Types Table
- id (PK)
- name
- description (TEXT)
- icon (STRING - file path)
- created_at, updated_at

### Reports Table
- id (PK)
- user_id (FK -> users)
- disaster_type_id (FK -> disaster_types)
- location
- description (TEXT)
- image (STRING - file path)
- created_at, updated_at

### Transactions Table
- id (PK)
- user_id (FK -> users)
- type (ENUM: topup, upgrade)
- amount (INTEGER)
- created_at, updated_at

## Routes Summary

### Frontend Routes
- `/login` - Login page
- `/register` - Register page
- `/dashboard` - User dashboard (protected)
- `/weather` - Weather forecast (protected)
- `/reports` - Reports list (protected)
- `/reports/new` - Create report (protected)
- `/reports/edit/:id` - Edit report (protected)
- `/topup` - Top up saldo (protected)
- `/upgrade` - Upgrade premium (protected)
- `/admin` - Admin dashboard (admin only)
- `/admin/disaster-types` - Manage disaster types (admin only)
- `/admin/transactions` - View all transactions (admin only)

### Backend API Routes
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user (protected)
- `GET /api/weather?city=...` - Get weather (protected)
- `GET /api/disaster-types` - List disaster types
- `GET /api/disaster-types/:id` - Get disaster type
- `POST /api/disaster-types` - Create disaster type (admin)
- `PUT /api/disaster-types/:id` - Update disaster type (admin)
- `DELETE /api/disaster-types/:id` - Delete disaster type (admin)
- `GET /api/reports` - List reports (protected)
- `GET /api/reports/:id` - Get report (protected)
- `POST /api/reports` - Create report (protected)
- `PUT /api/reports/:id` - Update report (protected)
- `DELETE /api/reports/:id` - Delete report (protected)
- `GET /api/transactions` - List transactions (protected)
- `POST /api/transactions/topup` - Top up (protected)
- `POST /api/transactions/upgrade` - Upgrade premium (protected)
- `GET /api/users/profile` - Get profile (protected)

