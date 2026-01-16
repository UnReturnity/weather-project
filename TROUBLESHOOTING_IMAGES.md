# Troubleshooting: Gambar Tidak Muncul Setelah Edit

Jika setelah edit disaster type dan upload gambar baru, gambar tidak muncul, ikuti langkah-langkah berikut:

## 🔍 Langkah Debugging

### 1. Cek Console Browser
Buka Developer Tools (F12) dan cek tab Console untuk melihat error:
- Error saat upload file
- Error saat fetch data
- Error saat load gambar

### 2. Cek Network Tab
Di Developer Tools > Network:
- Cek apakah request `PUT /api/disaster-types/:id` berhasil (status 200)
- Cek response dari API, pastikan `icon` field ada dan benar
- Cek apakah request ke gambar (GET `/static/icons/...`) berhasil

### 3. Cek File di Server
Pastikan file benar-benar ter-upload ke folder:
```
backend/uploads/icons/
```

Cek apakah file dengan nama yang sesuai ada di folder tersebut.

### 4. Cek Database
Pastikan path icon di database benar:
```sql
SELECT id, name, icon FROM disaster_types WHERE id = [id_yang_di_edit];
```

Path harus dalam format: `/static/icons/icon-xxxxx.jpg`

### 5. Cek Backend Logs
Lihat console backend untuk error saat upload:
- Error saat save file
- Error saat update database
- Error saat serve static files

## 🛠️ Solusi Umum

### Masalah: File tidak ter-upload

**Penyebab:**
- File terlalu besar (>5MB)
- Format file tidak didukung
- Backend tidak berjalan
- Folder uploads tidak ada

**Solusi:**
```bash
# Pastikan folder uploads ada
cd backend
mkdir -p uploads/icons
mkdir -p uploads/reports

# Restart backend
npm run dev
```

### Masalah: Gambar tidak muncul setelah edit

**Penyebab:**
- Cache browser
- State tidak ter-refresh
- Path icon salah di database

**Solusi:**
1. Hard refresh browser: `Ctrl + Shift + R` (Windows) atau `Cmd + Shift + R` (Mac)
2. Clear browser cache
3. Cek apakah path icon di database benar

### Masalah: Gambar muncul tapi error 404

**Penyebab:**
- File tidak ada di folder yang benar
- Path di database tidak sesuai dengan static route
- Backend tidak serve static files dengan benar

**Solusi:**
1. Cek file ada di `backend/uploads/icons/`
2. Cek path di database: harus `/static/icons/filename.jpg`
3. Pastikan backend serve static files di `server.js`:
   ```javascript
   app.use('/static/icons', express.static(path.join(__dirname, 'uploads', 'icons')));
   ```

## 🔄 Cara Reset

Jika semua tidak berhasil, coba:

1. **Hapus dan buat ulang disaster type:**
   - Hapus disaster type yang bermasalah
   - Buat baru dengan gambar

2. **Restart backend:**
   ```bash
   cd backend
   # Stop server (Ctrl+C)
   npm run dev
   ```

3. **Clear browser cache:**
   - Hard refresh: `Ctrl + Shift + R`
   - Atau clear cache di browser settings

## 📝 Checklist

Sebelum melaporkan masalah, pastikan:

- [ ] Backend berjalan di `http://localhost:5000`
- [ ] File ada di folder `backend/uploads/icons/`
- [ ] Path icon di database benar (`/static/icons/...`)
- [ ] Format file didukung (JPEG, PNG, GIF, SVG, WebP)
- [ ] Ukuran file < 5MB
- [ ] Browser sudah di-hard refresh
- [ ] Tidak ada error di console browser
- [ ] Tidak ada error di backend logs

## 🐛 Debug Mode

Untuk melihat lebih detail, tambahkan console.log di:

**Frontend (`DisasterTypeManagement.jsx`):**
```javascript
console.log('Form Data:', formData);
console.log('Response:', response);
```

**Backend (`disasterTypeController.js`):**
```javascript
console.log('File uploaded:', req.file);
console.log('Update data:', updateData);
console.log('Updated disaster type:', disasterType);
```

## 💡 Tips

1. **Gunakan gambar kecil** (< 1MB) untuk testing
2. **Gunakan format PNG atau JPEG** untuk kompatibilitas terbaik
3. **Cek file permissions** di folder uploads
4. **Pastikan tidak ada karakter khusus** di nama file

