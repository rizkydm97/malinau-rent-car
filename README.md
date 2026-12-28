# Malinau Prestige Rent Car

1. Supabase: buat project, buka SQL Editor, jalankan `schema.sql`, lalu `video.sql`.
2. Authentication > Users > Add user (centang auto confirm). Lalu jalankan perintah `insert into admins` di akhir `schema.sql`.
3. Project Settings > API: salin Project URL dan anon/publishable key ke `config.js`. Jangan pakai service_role key.
4. GitHub: buat repository, upload semua file ini.
5. Vercel: Add New > Project > import repository, Framework "Other", Deploy.

Web publik: `/` · Admin: `/admin`
Update: ubah file di GitHub, Vercel otomatis deploy ulang.

Setelah online, masuk /admin lalu isi ulang data (mobil, harga, foto, teks); data lama di browser tidak ikut pindah.
