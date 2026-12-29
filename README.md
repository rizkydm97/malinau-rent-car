# Malinau Prestige Rent Car

1. Supabase: buat project, buka SQL Editor, jalankan `sql/schema.sql`, lalu `sql/video.sql`.
2. Authentication > Users > Add user (centang auto confirm). Lalu jalankan perintah `insert into admins` di akhir `sql/schema.sql`.
3. Project Settings > API: salin Project URL dan anon/publishable key ke `js/config.js`. Jangan pakai service_role key.
4. GitHub: buat repository, upload semua file ini.
5. Vercel: Add New > Project > import repository, Framework "Other", Deploy.

Web publik: `/` · Admin: `/admin`
Update: ubah file di GitHub, Vercel otomatis deploy ulang.

Setelah online, masuk /admin lalu isi ulang data (mobil, harga, foto, teks); data lama di browser tidak ikut pindah.

## Susunan folder
- `assets/` gambar
- `css/` tampilan
- `js/` program
- `sql/` perintah database (dijalankan manual di Supabase)
- `api/` fungsi Vercel
