# Reset Password Admin

Jika Anda lupa password admin, ada beberapa cara untuk meresetnya:

## 🚀 Cara 1: Menggunakan Script Reset (Paling Mudah)

### Reset ke Password Default (admin123)

```bash
cd backend
npm run reset-admin
```

### Reset ke Password Custom

```bash
cd backend
npm run reset-admin password_baru_anda
```

**Contoh:**
```bash
npm run reset-admin mynewpassword123
```

## 🔄 Cara 2: Menggunakan Seeder (Reset ke Default)

Jika admin user sudah ada, undo seeder dulu lalu jalankan lagi:

```bash
cd backend

# Undo seeder admin
npx sequelize-cli db:seed:undo --seed 20240101000001-seed-admin.js

# Jalankan seeder lagi (akan membuat admin dengan password: admin123)
npm run seed
```

**Catatan:** Cara ini akan membuat admin baru jika belum ada, atau reset ke default jika sudah ada.

## 💻 Cara 3: Manual dengan SQL (Advanced)

Jika Anda punya akses langsung ke MySQL:

1. Generate hash password dengan Node.js:
```bash
node -e "const bcrypt = require('bcrypt'); bcrypt.hash('password_baru', 10).then(hash => console.log(hash));"
```

2. Update di MySQL:
```sql
USE weather_disaster_db;
UPDATE users SET password = 'hash_yang_di_generate' WHERE username = 'admin';
```

## 📝 Informasi Default Admin

Setelah reset, login dengan:
- **Username:** `admin`
- **Password:** `admin123` (atau password yang Anda set)

## ⚠️ Catatan Penting

1. **Pastikan database sudah terhubung** - File `.env` harus sudah dikonfigurasi dengan benar
2. **Pastikan migrations sudah dijalankan** - Tabel `users` harus sudah ada
3. **Ganti password setelah login** - Untuk keamanan, segera ganti password default setelah login

## 🔍 Troubleshooting

### Error: Cannot find module
```bash
# Pastikan dependencies sudah diinstall
cd backend
npm install
```

### Error: Database connection failed
- Check file `.env` sudah benar
- Pastikan MySQL server berjalan
- Verify database name, user, dan password di `.env`

### Error: Admin user tidak ditemukan
```bash
# Jalankan seeder untuk membuat admin user
npm run seed
```

## 🎯 Quick Reference

```bash
# Reset ke password default
npm run reset-admin

# Reset ke password custom
npm run reset-admin passwordku123

# Buat admin baru (jika belum ada)
npm run seed
```

