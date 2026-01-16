import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import db from './src/config/db.js';
import { User } from './src/models/index.js';

dotenv.config();

const resetAdminPassword = async () => {
  try {
    // Connect to database
    await db.authenticate();
    console.log('✅ Database connected');

    // Password baru (default: admin123, bisa diubah di sini)
    const newPassword = process.argv[2] || 'admin123';
    
    console.log('🔐 Reset Password Admin');
    console.log('======================');
    console.log(`Username: admin`);
    console.log(`Password baru: ${newPassword}`);
    console.log('');

    // Cari user admin
    const admin = await User.findOne({ where: { username: 'admin' } });

    if (!admin) {
      console.log('❌ Admin user tidak ditemukan!');
      console.log('💡 Jalankan seeder terlebih dahulu: npm run seed');
      process.exit(1);
    }

    // Hash password baru
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await admin.update({ password: hashedPassword });

    console.log('✅ Password admin berhasil direset!');
    console.log('');
    console.log('📝 Login dengan:');
    console.log(`   Username: admin`);
    console.log(`   Password: ${newPassword}`);
    console.log('');
    console.log('⚠️  Jangan lupa ganti password ini setelah login!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('');
    console.error('💡 Pastikan:');
    console.error('   1. Database sudah terhubung');
    console.error('   2. File .env sudah dikonfigurasi');
    console.error('   3. Migrations sudah dijalankan');
    process.exit(1);
  }
};

resetAdminPassword();

