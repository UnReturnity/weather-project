# How to Run Seeder

## Prerequisites

1. ✅ MySQL database sudah dibuat
2. ✅ File `.env` sudah dikonfigurasi dengan benar
3. ✅ Dependencies sudah diinstall (`npm install`)
4. ✅ Migrations sudah dijalankan (`npm run migrate`)

## Step-by-Step

### 1. Pastikan Database dan Migrations Selesai

Sebelum menjalankan seeder, pastikan:
```bash
# Pastikan database sudah dibuat
# CREATE DATABASE weather_disaster_db;

# Jalankan migrations dulu
cd backend
npm i
npm run migrate
```

### 2. Jalankan Semua Seeders

Untuk menjalankan semua seeder sekaligus:

```bash
cd backend
npm run seed
```

**Output yang diharapkan:**
```
== 20240101000001-seed-admin: migrating =======
== 20240101000001-seed-admin: migrated (0.xxx s)

== 20240101000002-seed-disaster-types: migrating =======
== 20240101000002-seed-disaster-types: migrated (0.xxx s)
```

### 3. Verifikasi Hasil

Setelah seeder berjalan, Anda akan mendapatkan:

**Admin User:**
- Username: `admin`
- Password: `admin123`
- Role: `admin`
- Subscription: `premium`

**Disaster Types:**
- Banjir
- Gempa Bumi
- Tanah Longsor
- Kebakaran
- Angin Topan

## Commands Available

### Run All Seeders
```bash
npm run seed
```

### Undo Last Seeder
```bash
npm run seed:undo
```

### Run Specific Seeder
```bash
npx sequelize-cli db:seed --seed 20240101000001-seed-admin.js
```

### Undo Specific Seeder
```bash
npx sequelize-cli db:seed:undo --seed 20240101000001-seed-admin.js
```

## Troubleshooting

### Error: Cannot find module 'sequelize-cli'
```bash
npm install --save-dev sequelize-cli
```

### Error: Database connection failed
- Check file `.env` sudah benar
- Pastikan MySQL server berjalan
- Verify database name, user, dan password

### Error: Table doesn't exist
```bash
# Jalankan migrations dulu
npm run migrate
# Lalu jalankan seeder
npm run seed
```

### Seeder sudah pernah dijalankan
Jika seeder sudah pernah dijalankan sebelumnya, undo dulu:
```bash
npm run seed:undo
npm run seed
```

## Complete Setup Flow

```bash
# 1. Install dependencies
npm install

# 2. Create database (in MySQL)
# CREATE DATABASE weather_disaster_db;

# 3. Run migrations
npm run migrate

# 4. Run seeders
npm run seed

# 5. Start server
npm run dev
```

## What Seeders Do

1. **seed-admin.js**: 
   - Membuat admin user dengan username `admin` dan password `admin123`
   - Role: admin, Subscription: premium

2. **seed-disaster-types.js**:
   - Membuat 5 tipe bencana default:
     - Banjir
     - Gempa Bumi
     - Tanah Longsor
     - Kebakaran
     - Angin Topan


