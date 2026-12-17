# Laporan Praktikum Pertemuan 7 — Pengujian API & Hak Akses

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Membuktikan kontrak HTTP, authentication, authorization, dan aturan bisnis menggunakan pengujian otomatis. Tanpa `RUN_DB_TESTS`, test berjalan dan test MySQL ditandai *skipped*; dengan `RUN_DB_TESTS=1` seluruh test harus berjalan. Skipped tidak boleh dilaporkan sebagai bukti bahwa database sudah diuji.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `backend/src/auth.js` | `requireAuth`, `requireRole`, `publicUser` |
| `backend/test/api.test.js` | Test HTTP (port dinamis, DB tiruan), test transaksi, test retry |
| `backend/test/mysql.test.js` | Test MySQL nyata (dua request berebut satu kursi) |

## 3. Potongan fungsi penting dan alasannya

### a. Verifikasi token dan role terbaru

```js
const match = /^Bearer (\S+)$/.exec(req.headers.authorization || '');
if (!match) throw new HttpError(401, 'Silakan login');
payload = jwt.verify(match[1], secret, { algorithms: ['HS256'] });
...
const user = await db.user.findUnique({ where: { id } });
req.user = publicUser(user); // Role dibaca ulang dari database.
```

- `jwt.verify` memeriksa signature, algoritma HS256, dan expiry. Membaca payload dengan decode saja bukan verifikasi.
- JWT hanya memuat `sub` dan klaim waktu; role dibaca ulang dari database, sehingga perubahan role langsung berlaku tanpa menunggu token kedaluwarsa.
- `requireRole` mengembalikan 403 bila role tidak cocok.

### b. 401 vs 403

401 berarti identitas belum dapat diverifikasi (tanpa token, token palsu, token expired). 403 berarti identitas valid tetapi role tidak cukup. Test memakai akun mahasiswa dan admin agar perbedaan ini benar-benar diperiksa.

### c. Anti eskalasi role

Register hanya membuat `MAHASISWA` dan memakai `.strict()`; body yang membawa `role: 'ADMIN'` ditolak 400. Akun ADMIN hanya dibuat lewat seed.

### d. Test HTTP dengan port dinamis

```js
const server = createApp({ db, secret }).listen(0, '127.0.0.1');
t.after(() => new Promise(resolve => server.close(resolve)));
```

`listen(0)` meminta port bebas dari sistem, request memakai `fetch` asli sehingga melewati middleware dan router, sedangkan DB tiruan membuat test cepat dan deterministik. `t.after` menutup server agar proses test selesai.

### e. Test aturan bisnis dan MySQL

Test service memastikan `create` tidak dipanggil saat kelas penuh dan opsi `Serializable` dipakai; test retry memastikan hanya P2034 yang diulang (maksimal 3 kali). Test MySQL memakai `Promise.allSettled` untuk dua pengguna berebut satu kursi: tepat satu berhasil, jumlah tersimpan satu, client kedua membaca data yang sama, dan cascade menghapus peserta saat jadwal dihapus.

## 4. Perintah menjalankan

```bash
npm --prefix lampiran-kode-lengkap/backend test
# Hanya jika MySQL, migrasi, dan DATABASE_URL siap:
cd lampiran-kode-lengkap/backend
RUN_DB_TESTS=1 npm test
```

## 5. Hasil pengujian

> Isi "Hasil aktual" dan "Bukti" dari output nyata (lengkap dengan versi Node dan commit). Jangan menyimpan token utuh sebagai bukti.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil | `npm test` tanpa `RUN_DB_TESTS` | Test HTTP, transaksi, dan retry lulus; test MySQL *skipped* | _(isi)_ | _(output terminal)_ |
| Berhasil (DB) | `RUN_DB_TESTS=1 npm test` | Semua test lulus, termasuk MySQL (satu peserta untuk kapasitas satu) | _(isi)_ | _(output terminal)_ |
| Gagal 1 | Mahasiswa `POST /jadwal` | 403 `Akses ditolak` | _(isi)_ | _(output test / curl)_ |
| Gagal 2 | Request tanpa token, token palsu, token expired | 401 untuk ketiganya | _(isi)_ | _(output test / curl)_ |
| Gagal 3 | Register dengan `role: 'ADMIN'` | 400 | _(isi)_ | _(output test / curl)_ |

## 6. Jawaban latihan implementasi

1. **Guard ADMIN dibuat selalu lolos (sementara).** Assertion `POST /jadwal` oleh mahasiswa yang mengharapkan 403 akan gagal karena server mengembalikan 201. Ini membuktikan test benar-benar menguji izin. Kembalikan perubahan sebelum commit.
2. **Test register dengan role ADMIN.** Contoh sudah ada pada `api.test.js` (variabel `escalated`):

   ```js
   const escalated = await request('/auth/register', '', 'POST', {
     nim: '2026003', nama: 'Baru', password: 'baru123', role: 'ADMIN',
   });
   assert.equal(escalated.status, 400);
   ```

   Ditolak karena skema register `.strict()` tidak mengizinkan field `role`.
3. **Menyimpan output test.** Simpan output beserta versi Node, commit, dan keterangan environment; samarkan token dan password.

## 7. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** Token dari header `Authorization: Bearer ...`, diperiksa di `requireAuth` (`auth.js`); body diperiksa skema Zod di `app.js`.

**2. Fungsi yang mengubah data/state, kapan respons tampil?** `requireAuth` mengisi `req.user` dari database; handler (mis. `db.jadwal.create`) mengubah data; respons dikirim setelah `await` selesai.

**3. Gagal sebelum/sesudah penyimpanan?** Pada `requireAuth`, kegagalan verifikasi atau pencarian user terjadi sebelum handler berjalan sehingga tidak ada data berubah (401). Kegagalan setelah penyimpanan hanya memengaruhi respons, bukan data yang sudah commit.

## 8. Kendala dan prasyarat

Test belum dijalankan saat penulisan. Test MySQL membutuhkan MySQL, migrasi, dan `DATABASE_URL`; gunakan database latihan terpisah dari produksi.

## 9. Kesimpulan

Pengujian otomatis membuktikan perbedaan 401/403, anti eskalasi role, validasi input, dan aturan kapasitas. Bukti isolasi transaksi yang sebenarnya hanya didapat dari test MySQL dengan `RUN_DB_TESTS=1`.
