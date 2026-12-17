# Laporan Praktikum Pertemuan 6 — Relasi & Transaksi Peserta

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Mendaftarkan pengguna ke kelas dan menjaga batas kapasitas ketika beberapa request berjalan bersamaan. Demo harus membuat jadwal, mendaftarkan mahasiswa, menolak pendaftaran kedua dengan 409, membatalkan pendaftaran, dan membersihkan jadwal. Test unit memeriksa kelas penuh, duplikat, jadwal tidak ada, dan retry konflik.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `backend/src/jadwal-service.js` | `serializable`, `daftarPeserta`, `ubahJadwal` |
| `backend/prisma/schema.prisma` | Model `Peserta`, `@@unique([jadwalId, userId])`, `onDelete: Cascade` |
| `backend/src/app.js` | Route `POST /jadwal/:id/peserta`, `DELETE /jadwal/:id/peserta/me`, `GET /peserta/me` |

> Tidak ada perubahan kode pada pertemuan ini; tambahkan di tabel bila ada.

## 3. Potongan fungsi penting dan alasannya

### a. Transaksi Serializable dengan retry terbatas

```js
export async function serializable(db, action) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await db.$transaction(action, { isolationLevel: 'Serializable' });
    } catch (error) {
      if (error.code !== 'P2034' || attempt === 2) throw error;
    }
  }
}
```

Jika "baca jumlah" dan "insert" dipisah, dua request bisa sama-sama melihat satu kursi kosong. `Serializable` menjalankan pemeriksaan dan penulisan sebagai satu unit terisolasi; database dapat membatalkan salah satu bila mendeteksi konflik (kode P2034). Retry hanya untuk P2034 dan maksimal tiga percobaan; error bisnis dan koneksi tidak diulang. Setelah tiga konflik, `errorHandler` memetakan P2034 menjadi 409.

### b. Urutan aturan pendaftaran

```js
export function daftarPeserta(db, jadwalId, userId) {
  return serializable(db, async (tx) => {
    const jadwal = await tx.jadwal.findUnique({ where: { id: jadwalId } });
    if (!jadwal) throw new HttpError(404, 'Jadwal tidak ditemukan');
    const existing = await tx.peserta.findUnique({ where: { jadwalId_userId: { jadwalId, userId } } });
    if (existing) throw new HttpError(409, 'Sudah terdaftar');
    const jumlah = await tx.peserta.count({ where: { jadwalId } });
    if (jumlah >= jadwal.kapasitas) throw new HttpError(409, 'Kelas penuh');
    return tx.peserta.create({ data: { jadwalId, userId } });
  });
}
```

Jadwal hilang → 404; duplikat dan kelas penuh → 409 karena bertentangan dengan keadaan data saat itu. `userId` berasal dari `req.user.id` (token terverifikasi), bukan dari body.

### c. Constraint sebagai lapisan kedua

`@@unique([jadwalId, userId])` mencegah duplikat meskipun ada jalur kode lain yang melakukan insert, dan foreign key mencegah pendaftaran ke user/jadwal yang sudah hilang. Pemeriksaan aplikasi memberi pesan bermakna, constraint mempertahankan integritas.

### d. Ubah kapasitas

`ubahJadwal` menghitung peserta dalam transaksi yang sama dengan update, sehingga admin tidak dapat menurunkan kapasitas di bawah jumlah peserta (409 `Kapasitas di bawah jumlah peserta`).

## 4. Perintah menjalankan

```bash
# Terminal baru, dari root repository; API dan seed sudah siap.
node lampiran-kode-lengkap/scripts/demo.mjs
# Unit test aturan transaksi tanpa database:
npm --prefix lampiran-kode-lengkap/backend test
# Test MySQL nyata (setelah MySQL, migrasi, DATABASE_URL siap):
cd lampiran-kode-lengkap/backend && RUN_DB_TESTS=1 npm test
```

## 5. Hasil pengujian

> Kolom "Hasil aktual" dan "Bukti" diisi dari hasil menjalankan sendiri. Test yang di-skip tidak boleh dilaporkan sebagai lulus.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil | `demo.mjs`: admin membuat jadwal kapasitas 1, mahasiswa `POST /jadwal/:id/peserta`, lalu `DELETE .../peserta/me` | 201 saat daftar, 204 saat batal, jadwal sementara terhapus | _(isi)_ | _(screenshot)_ |
| Gagal 1 | Daftar dua kali ke jadwal yang sama | 409 `Sudah terdaftar` | _(isi)_ | _(screenshot)_ |
| Gagal 2 | Daftar ke jadwal kapasitas 1 yang sudah terisi (mis. jadwal 1002 dari seed) | 409 `Kelas penuh` | _(isi)_ | _(screenshot)_ |
| Gagal 3 | Daftar ke ID jadwal yang tidak ada | 404 `Jadwal tidak ditemukan` | _(isi)_ | _(screenshot)_ |
| Unit test | `npm test` tanpa `RUN_DB_TESTS` | Test unit lulus; test MySQL tertulis *skipped* | _(isi)_ | _(output terminal)_ |

## 6. Jawaban latihan implementasi

1. **Kapasitas 1, dua akun.** Akun pertama mendapat 201; akun kedua mendapat 409 `Kelas penuh` karena `jumlah >= kapasitas`.
2. **Kapasitas 0 vs 1 setelah ada satu peserta.** Kapasitas 0 gagal di validasi Zod (`min(1)`) → 400 sebelum service dipanggil. Kapasitas 1 diterima karena tidak di bawah jumlah peserta. Penurunan di bawah jumlah peserta (mis. dari 3 ke 1 saat ada 2 peserta) gagal pada aturan bisnis `ubahJadwal` → 409. Jadi 400 = format angka salah, 409 = bertentangan dengan keadaan data.
3. **Mengapa unit test belum membuktikan isolasi transaksi.** Unit test memakai database tiruan (`tx` dan `db` mock), jadi hanya memeriksa logika dan opsi `Serializable`, bukan perilaku penguncian MySQL. Hanya `RUN_DB_TESTS=1` yang menjalankan dua request nyata berebut satu kursi dan membuktikan tepat satu berhasil.

## 7. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** ID jadwal dari `req.params.id` (diperiksa `idSchema` di `app.js`); `userId` dari token (diperiksa `requireAuth` di `auth.js`); kapasitas dan duplikat diperiksa di `daftarPeserta`.

**2. Fungsi yang mengubah data dan kapan respons tampil?** `tx.peserta.create` di dalam `daftarPeserta`; respons 201 dikirim setelah transaksi commit.

**3. Gagal sebelum/sesudah penyimpanan?** Gagal sebelum `create` (jadwal hilang, duplikat, penuh) membuat transaksi dibatalkan dan tidak ada baris tertulis. Jika `create` sudah commit, data tersimpan; kegagalan sesudahnya hanya memengaruhi respons, jadi klien perlu memuat ulang `/peserta/me` sebelum mencoba lagi.

## 8. Kendala dan prasyarat

Pengujian langsung belum dijalankan saat penulisan. Prasyarat: MySQL aktif, migrasi dan seed sudah dijalankan, `DATABASE_URL` benar untuk `RUN_DB_TESTS=1`.

## 9. Kesimpulan

Pendaftaran peserta aman terhadap request bersamaan karena pemeriksaan dan penulisan berada dalam satu transaksi Serializable dengan retry terbatas, dengan constraint database sebagai lapisan pengaman kedua.
