# Laporan Praktikum Pertemuan 16 — Demo, Evaluasi & Serah Terima

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Menyerahkan aplikasi yang dapat dijalankan ulang beserta penjelasan kode, hasil uji, dan evaluasi teknis. Hasil yang harus dapat diperagakan: anggota kelompok lain dapat menjalankan aplikasi mengikuti README tanpa langkah rahasia; demonstrasi menunjukkan admin mengelola jadwal dan mahasiswa mendaftar melalui web/mobile pada satu database.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `README.md` (lampiran kode lengkap) | Setup ulang, kontrak API, peta source, troubleshooting |
| `scripts/demo.mjs` | Demo HTTP terukur |
| Repo proyek kelompok | Perubahan aplikasi (hash commit yang didemokan: ___) |

## 3. Skenario demo (urutan terukur)

1. Health check `GET /health` → 200.
2. Login admin (`2026001/admin123`), tambah kelas kapasitas satu.
3. Login mahasiswa (`2026002/mhs123`), daftar → 201.
4. Coba daftar lagi → 409 (duplikat); coba kelas penuh → 409.
5. Batalkan pendaftaran → 204.
6. Tunjukkan data di web dan mobile setelah refresh (satu database yang sama).
7. Mahasiswa mencoba operasi admin → 403.

Penjelasan end-to-end (satu request pendaftaran): handler tombol → helper HTTP (`api.ts`/`api.dart`) → router Express → `requireAuth` → `daftarPeserta` (transaksi Serializable) → query Prisma → constraint MySQL (`@@unique`, foreign key) → respons kembali → state UI diperbarui.

## 4. Perintah menjalankan (simulasi penerima proyek)

```bash
# Dari root repository:
npm install
npm run docs:build
# Ikuti README lampiran untuk .env, MySQL, migrasi, seed.
npm --prefix lampiran-kode-lengkap/backend test
npm --prefix lampiran-kode-lengkap/web run check
npm --prefix lampiran-kode-lengkap/web run build
node lampiran-kode-lengkap/scripts/demo.mjs
```

## 5. Hasil pengujian dan bukti

> Pisahkan: lulus, skipped, gagal, dan belum dijalankan. Bukti tidak boleh memuat token utuh atau `.env`.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil | Demo alur sukses (bagian 3, langkah 1–6) | Semua status sesuai; data konsisten di web dan mobile | _(isi)_ | _(rekaman demo / screenshot)_ |
| Gagal 1 | Mahasiswa mengakses operasi admin | 403 `Akses ditolak` | _(isi)_ | _(screenshot / curl)_ |
| Gagal 2 | Daftar ke kelas penuh | 409 `Kelas penuh` | _(isi)_ | _(screenshot / curl)_ |
| Clean setup | Anggota yang tidak menulis README menjalankan setup dari awal | Berjalan tanpa langkah rahasia | _(isi)_ | _(catatan perbaikan README)_ |
| Test | `npm test` (+ `RUN_DB_TESTS=1`), `web check/build`, `flutter analyze/test` | Lulus; skipped/belum dijalankan dicatat apa adanya | _(isi)_ | _(output terminal)_ |

## 6. Checklist serah terima

- [ ] Source, lockfile (`package-lock.json`), dan folder migrasi ikut diserahkan.
- [ ] `.env.example` ada; `.env`, `node_modules`, output build, token, dan kredensial produksi tidak di-commit.
- [ ] Langkah setup tiap platform (backend, web, Flutter) lengkap, termasuk akun demo lokal dan troubleshooting.
- [ ] Artefak web/APK diberi versi yang merujuk commit; bila belum ada deployment, dinyatakan bahwa yang diserahkan adalah aplikasi lokal beserta artefak build.
- [ ] Hash commit yang didemokan: ___; versi Node ___; versi Flutter ___.

## 7. Evaluasi teknis

**Desain.**

- Satu API untuk Svelte dan Flutter mengurangi duplikasi aturan bisnis: validasi, izin, dan kapasitas ditegakkan di server sehingga kedua client memperlihatkan perilaku yang sama.
- Kapasitas diperiksa dalam transaksi Serializable agar dua request tidak merebut kursi terakhir bersamaan; constraint `@@unique` dan foreign key menjadi lapisan kedua.
- Peran tetap diperiksa di server (`requireRole`, role dibaca ulang dari database) karena menyembunyikan tombol di UI tidak melindungi endpoint.
- State di memori (array P3) hilang saat server mati, sedangkan MySQL mempertahankan data akun, jadwal, dan pendaftaran.

**Keterbatasan yang nyata (dampak dan prioritas perbaikan).**

| Keterbatasan | Dampak | Prioritas | Verifikasi perbaikan |
|---|---|---|---|
| Tidak ada realtime push | Perubahan client lain baru terlihat setelah refresh | Rendah | Uji lintas client setelah refresh |
| Tidak ada refresh token / token di memori | Sesi hilang saat refresh atau restart aplikasi; token berlaku maks. 1 jam | Sedang | Uji login ulang, masa berlaku token |
| Tidak ada halaman admin di Flutter | CRUD admin hanya lewat web | Rendah | Uji manual setelah ditambahkan |
| Mobile maksimal 100 hasil tanpa pagination | Daftar besar tidak lengkap/berat | Sedang | Uji dengan >100 jadwal |
| Belum ada rate limiting, pemulihan akun, audit log, pencabutan sesi | Belum aman untuk akses publik | Tinggi sebelum publik | Uji brute-force login |

**Masalah yang ditemukan dan perbaikannya:** _(isi: masalah → penyebab di kode → perbaikan → hasil uji ulang → pekerjaan lanjutan)_

## 8. Rubrik penilaian (sebagai acuan)

Implementasi berjalan 40%, penjelasan alur dan kode 30%, pengujian serta penanganan error 20%, reproduktibilitas dokumentasi 10%. Setiap anggota harus dapat menjelaskan setidaknya satu alur yang benar-benar diimplementasikan.

## 9. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** Untuk pendaftaran: ID jadwal dari `req.params.id` (diperiksa `idSchema`), identitas dari token (`requireAuth`), dan aturan kapasitas/duplikat di `daftarPeserta` (`jadwal-service.js`).

**2. Fungsi yang mengubah data/state, kapan respons tampil?** `tx.peserta.create` di dalam `daftarPeserta`; respons 201 dikirim setelah transaksi commit, lalu state UI diperbarui oleh `muat()`.

**3. Gagal sebelum/sesudah penyimpanan?** Sebelum `create` (jadwal hilang, duplikat, penuh) transaksi dibatalkan tanpa data tertulis dan klien menerima 404/409. Sesudah commit, data sudah tersimpan; bila respons gagal sampai ke klien, klien harus memuat ulang `/peserta/me` sebelum mencoba lagi agar tidak memicu duplikat.

## 10. Kendala dan prasyarat

Belum dijalankan saat penulisan: demo, clean setup, rekaman (maks. sepuluh menit: satu alur sukses, dua kasus gagal, penjelasan fungsi inti), dan hasil uji perlu diisi dari lingkungan Anda dan kelompok.

## 11. Kesimpulan

Serah terima yang baik berarti aplikasi dapat dijalankan ulang oleh orang lain dari README, dengan bukti uji yang jujur (lulus/skipped/gagal/belum dijalankan), evaluasi desain, dan keterbatasan yang dicatat beserta rencana perbaikannya.
