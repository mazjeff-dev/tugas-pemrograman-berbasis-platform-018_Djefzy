# Kegiatan Praktikum Pertemuan 03

## Judul
Sistem Autentikasi dan Otorisasi Pengguna

## Tujuan
1. Memahami penerapan autentikasi pengguna menggunakan JSON Web Token (JWT).
2. Menerapkan proses login dan registrasi pengguna.
3. Memahami penggunaan bcrypt untuk melakukan hash kata sandi.
4. Menerapkan middleware autentikasi dan otorisasi berdasarkan peran pengguna.
5. Menghubungkan frontend web dengan backend API.
6. Memahami penggunaan CSS komponen dan Tailwind Utility pada frontend.

## Teknologi
- Node.js
- Express.js
- bcryptjs
- JSON Web Token (JWT)
- Svelte
- TypeScript
- Tailwind CSS
- Vite

## Langkah Pengerjaan

### 1. Backend
Backend dikembangkan menggunakan Express.js dengan struktur route dan middleware.

Fitur autentikasi yang dibuat:
- Registrasi pengguna melalui `POST /api/v1/auth/register`.
- Login pengguna melalui `POST /api/v1/auth/login`.
- Mendapatkan profil pengguna melalui `GET /api/v1/auth/me`.
- Middleware `requireAuth` untuk memeriksa token JWT.
- Middleware `requireRole` untuk membatasi akses berdasarkan peran.
- Endpoint rekap administrator melalui `GET /api/v1/admin/rekap`.

Kata sandi pengguna disimpan dalam bentuk hash menggunakan bcryptjs. Token JWT digunakan untuk mengidentifikasi pengguna yang telah berhasil login.

### 2. Frontend Web
Frontend dibuat menggunakan Svelte, TypeScript, dan Tailwind CSS.

Komponen yang digunakan:
- `CardComponent.svelte`: komponen kartu login dengan CSS yang didefinisikan di dalam komponen.
- `CardUtility.svelte`: komponen kartu informasi menggunakan kelas Tailwind Utility.
- `App.svelte`: mengatur halaman login, proses autentikasi, informasi pengguna, dan proses keluar.
- `api.ts`: menghubungkan frontend dengan endpoint backend.

Frontend menyediakan dua jenis login:
- Login Administrator.
- Login Mahasiswa.

Setelah login berhasil, aplikasi menampilkan nama, NIM, dan peran pengguna.

### 3. Pengujian
Pengujian backend yang telah dilakukan:
- Endpoint utama API berhasil diakses.
- Login administrator berhasil.
- Login mahasiswa berhasil.
- Pengambilan profil dengan token berhasil.
- Akses tanpa token menghasilkan respons 401.
- Akses menggunakan token tidak valid menghasilkan respons 401.
- Akses mahasiswa ke endpoint khusus administrator menghasilkan respons 403.
- Registrasi pengguna baru berhasil dan akun dapat digunakan untuk login.

Pengujian frontend:
- Halaman web berhasil ditampilkan.
- Login administrator berhasil.
- Login mahasiswa berhasil.
- Identitas dan peran pengguna ditampilkan dengan benar.
- Proses keluar tersedia.
- Build frontend berhasil tanpa peringatan.

## Hasil
Kegiatan praktikum menghasilkan backend API dengan autentikasi dan otorisasi pengguna serta frontend web yang terhubung ke backend.

Dua jenis akun, yaitu administrator dan mahasiswa, berhasil melakukan login. Pembatasan akses berdasarkan peran juga berhasil diuji melalui backend.

Implementasi frontend menggunakan CSS komponen dan Tailwind Utility untuk membangun tampilan aplikasi.

## Bukti
Bukti pengerjaan berupa hasil pengujian endpoint backend, hasil pengujian login administrator dan mahasiswa, serta hasil build frontend.

Folder `screenshots` disediakan untuk menyimpan tangkapan layar apabila diperlukan.

## Cara Menjalankan

### Backend
1. Buka terminal pada folder backend.
2. Jalankan `npm install` jika dependensi belum terpasang.
3. Pastikan konfigurasi `.env` tersedia.
4. Jalankan server menggunakan `npm start` atau perintah start yang tersedia pada `package.json`.

Backend berjalan pada `http://localhost:3000`.

### Frontend Web
1. Buka terminal pada folder `frontend/web`.
2. Jalankan `npm install` jika dependensi belum terpasang.
3. Jalankan `npm run dev`.
4. Buka alamat lokal yang ditampilkan Vite.

Frontend menggunakan proxy `/api` menuju backend pada `http://localhost:3000`.
