# Laporan Praktikum Pertemuan 15 — Build & Persiapan Rilis

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Menghasilkan artefak produksi dan menyiapkan proses rilis yang dapat diverifikasi serta dipulihkan. Hasil yang harus dapat diperagakan: `web/dist` berisi aset untuk hosting statis; backend dijalankan dengan `npm start` dari folder backend setelah env dan database siap; workflow CI menjalankan test dengan service MySQL (hasil run diperiksa di repository kelompok).

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `.github/workflows/praktikum.yml` | CI: MySQL 8.4, Node 24, backend + web + Flutter |
| `backend/src/server.js` | Koneksi DB sebelum listen, penutupan bersih saat SIGINT/SIGTERM |
| `web/vite.config.ts` | `strictPort: true`, port 5173 |

## 3. Potongan penting dan alasannya

### a. Lockfile dan instalasi

`npm install` dipakai pada langkah praktikum (dapat membuat/memperbarui lockfile). `npm ci` dipakai pada CI: instalasi bersih sesuai lockfile, menghapus `node_modules`, dan tidak mengubah `package.json`/lockfile. Tidak perlu menjalankan keduanya berturut-turut. Prisma dan `@prisma/client` dipatok pada versi yang sama; jalankan `generate` setelah instalasi.

### b. Workflow CI

```yaml
services:
  mysql:
    image: mysql:8.4
    ...
env:
  DATABASE_URL: mysql://praktikum:test_only@127.0.0.1:3306/praktikum_test
  RUN_DB_TESTS: '1'
steps:
  - run: npm --prefix lampiran-kode-lengkap/backend ci
  - run: npm --prefix lampiran-kode-lengkap/backend run generate
  - run: npm --prefix lampiran-kode-lengkap/backend run db:deploy
  - run: npm --prefix lampiran-kode-lengkap/backend run db:seed   # dua kali (uji idempoten)
  - run: npm --prefix lampiran-kode-lengkap/backend test
  - run: npm --prefix lampiran-kode-lengkap/web run check
  - run: npm --prefix lampiran-kode-lengkap/web run build
```

CI memasang Node 24, menerapkan migrasi pada service MySQL, menjalankan seed dua kali, dan test dengan `RUN_DB_TESTS=1`; job Flutter menjalankan `analyze` dan `test`. CI berbeda dari deploy dan tidak mempublikasikan aplikasi.

### c. Migrasi deployment

`db:deploy` menerapkan migrasi yang sudah di-commit tanpa membuat migrasi baru. Jangan menjalankan `migrate dev` pada produksi; siapkan backup dan uji pemulihan sebelum perubahan schema yang menghapus atau mengubah data.

### d. Build web

Vite menggabungkan source menjadi aset statis; `VITE_API_URL` masuk ke aset saat build, jadi isi URL HTTPS backend target sebelum build rilis. Hosting hanya membutuhkan `dist`; `.env` dan source backend tidak ikut dipublikasikan.

### e. Konfigurasi backend

Sediakan `DATABASE_URL`, `JWT_SECRET` acak, `WEB_ORIGIN` persis origin web, dan `PORT` di environment host. Jalankan dari folder backend karena `dotenv` membaca `.env` relatif terhadap cwd. Gunakan HTTPS di depan backend dan batasi akses database; port DB compose hanya untuk latihan lokal.

### f. Artefak Flutter

`flutter build apk --release --dart-define=API_URL=https://alamat-api/api/v1` untuk APK; `flutter build web` dengan define yang sama untuk web. Jangan menyalin pengecualian cleartext debug ke release.

## 4. Perintah menjalankan

```bash
npm --prefix lampiran-kode-lengkap/backend install
npm --prefix lampiran-kode-lengkap/backend run generate
npm --prefix lampiran-kode-lengkap/backend run db:deploy
npm --prefix lampiran-kode-lengkap/backend test
npm --prefix lampiran-kode-lengkap/web install
npm --prefix lampiran-kode-lengkap/web run check
npm --prefix lampiran-kode-lengkap/web run build
npm --prefix lampiran-kode-lengkap/web run preview   # preview lokal, bukan server produksi
```

## 5. Hasil pengujian

> Isi "Hasil aktual" dan "Bukti" dari hasil menjalankan sendiri. Bila workflow belum dijalankan di GitHub, tulis "CI belum dijalankan" dan gunakan hasil lokal.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil 1 | `npm run build` pada web dengan `VITE_API_URL` staging | `web/dist` terbentuk; Network memanggil endpoint target | _(isi)_ | _(screenshot / listing dist)_ |
| Berhasil 2 | Backend: generate → db:deploy → test → `npm start` | Server mencetak "API siap pada port ..."; `/health` 200 | _(isi)_ | _(output terminal)_ |
| Berhasil 3 | Push dan jalankan workflow di repo kelompok | Job backend-web-docs dan flutter hijau | _(isi: atau "CI belum dijalankan")_ | _(link run / screenshot)_ |
| Gagal | Jalankan backend dengan `JWT_SECRET` placeholder atau kurang dari 32 karakter | Server menolak: "Isi JWT_SECRET acak minimal 32 karakter" | _(isi)_ | _(output terminal)_ |

## 6. Runbook rilis (tanpa secret aktual)

1. **Konfigurasi.** Set `DATABASE_URL`, `JWT_SECRET` (acak ≥32 karakter), `WEB_ORIGIN` (origin web persis), `PORT` di environment host; jangan commit `.env`.
2. **Backup sebelum migrasi.** Ekspor dump database (mis. `mysqldump`) dan simpan di lokasi terpisah; catat versi migrasi saat ini.
3. **Migrasi.** `npm run db:deploy` dari folder backend (bukan `migrate dev`). Catat versi migrasi yang diterapkan.
4. **Deploy.** Backend: `npm start` dari folder backend di belakang HTTPS. Web: unggah `web/dist` yang dibangun dengan `VITE_API_URL` HTTPS target.
5. **Health check dan smoke test (staging).** `/health` 200, login, baca daftar, satu transaksi pendaftaran; restart backend dan pastikan data tetap ada. Catat nomor versi dan commit.
6. **Restore.** Pulihkan dari dump terakhir ke database kosong, lalu `db:deploy` dan jalankan smoke test.
7. **Rollback.** Kembalikan kode ke commit sebelumnya dan, bila perlu, restore database dari backup. Rollback kode belum tentu dapat membalik migrasi database, jadi backup wajib sebelum perubahan schema.
8. **Sebelum akses publik.** Ganti akun seed, tambah rate limiting login, pemulihan akun, dan pencabutan sesi (contoh memakai JWT satu jam di memori tanpa manajemen sesi lengkap).

## 7. Jawaban latihan implementasi

1. **Build web dengan URL staging.** Setelah build, buka DevTools → Network dan pastikan request menuju host staging, bukan `localhost`. _(Catat URL yang dipakai.)_
2. **Workflow di repo kelompok.** _(Lampirkan hasil job atau tulis "CI belum dijalankan".)_
3. **Runbook.** Lihat bagian 6.

## 8. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** Konfigurasi dari environment (`DATABASE_URL`, `JWT_SECRET`, `WEB_ORIGIN`, `PORT`); `createApp` menolak `JWT_SECRET` kosong, kurang dari 32 karakter, atau berawalan `GANTI_`.

**2. Fungsi yang mengubah data/state, kapan respons tampil?** `db.$connect()` pada `server.js` dijalankan sebelum `app.listen`; pesan "API siap pada port ..." baru tercetak setelah server mendengarkan.

**3. Gagal sebelum/sesudah penyimpanan?** Bila database belum siap, `$connect()` gagal sebelum `listen` sehingga server tidak menerima request. Saat SIGINT/SIGTERM, listener ditutup lebih dulu lalu koneksi database diputus (`$disconnect`), sehingga request yang sedang berjalan sempat selesai sebelum proses keluar.

## 9. Kendala dan prasyarat

Belum dijalankan saat penulisan (build, CI, dan deploy memerlukan lingkungan Anda). Prasyarat: Node 24, MySQL, repo kelompok di GitHub untuk melihat hasil CI, Flutter SDK untuk artefak mobile.

## 10. Kesimpulan

Rilis yang dapat diulang membutuhkan lockfile/`npm ci`, migrasi `db:deploy`, build dengan URL API target, CI dengan MySQL, smoke test, serta runbook backup dan rollback; seluruhnya perlu diverifikasi, bukan diasumsikan.
