# Laporan Praktikum Pertemuan 5 — CRUD, Validasi & Error

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Membangun operasi baca, tambah, ubah, dan hapus jadwal dengan batas input serta bentuk error yang konsisten (400/404/409). Hasil yang harus dapat diperagakan: skrip demo mencetak login 200, create 201, read 200, update 200, delete 204, dan read sesudah delete 404; skrip berhenti dengan exit code bukan nol bila ada status berbeda.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `backend/src/app.js` | `createApp`: middleware, skema Zod, router `/api/v1` (CRUD jadwal) |
| `backend/src/errors.js` | `HttpError`, `asyncRoute`, `errorHandler` |
| `scripts/demo.mjs` | Skrip verifikasi status HTTP |

> Pada pertemuan ini kode dipelajari dan diverifikasi tanpa perubahan. Bila ada file yang diubah saat latihan, tambahkan di tabel ini.

## 3. Potongan fungsi penting dan alasannya

### a. Skema validasi (Zod)

```js
const idSchema = z.coerce.number().int().positive().max(2147483647);
const jadwalSchema = z.object({
  judul: z.string().trim().min(3).max(120),
  kapasitas: z.number().int().min(1).max(500),
}).strict();
```

- `judul` di-trim lalu dibatasi 3–120 karakter; `kapasitas` harus angka JSON bulat 1–500 (string `"20"` ditolak).
- `.strict()` menolak field asing, jadi client tidak bisa menyelipkan field lain.
- `idSchema` mengubah `req.params.id` (string) menjadi integer positif dalam rentang kolom `Int` MySQL. Input `abc` menghasilkan 400, sedangkan angka valid yang tidak ada menghasilkan 404.
- Validasi di browser hanya membantu pengguna; request dari curl tetap harus diperiksa server.

### b. Route CRUD dengan auth sebelum mutasi

```js
api.post('/jadwal', auth, admin, asyncRoute(async (req, res) => {
  const data = await db.jadwal.create({ data: jadwalSchema.parse(req.body) });
  res.status(201).json({ data });
}));
api.delete('/jadwal/:id', auth, admin, asyncRoute(async (req, res) => {
  await db.jadwal.delete({ where: { id: idSchema.parse(req.params.id) } });
  res.status(204).end();
}));
```

- POST mengembalikan 201, PUT mengganti seluruh field (judul dan kapasitas wajib), DELETE mengembalikan 204 tanpa body.
- `auth` dan `admin` dipasang sebelum handler, sehingga pengguna biasa yang mengirim request manual tetap mendapat 403. Menyembunyikan tombol di UI tidak melindungi endpoint.

### c. Penanganan error terpusat (`errors.js`)

```js
export const asyncRoute = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};
export function errorHandler(error, req, res, next) {
  if (error.name === 'ZodError') return res.status(400).json({ message: 'Input tidak valid', errors: error.flatten() });
  if (error.code === 'P2002') return res.status(409).json({ message: 'Data sudah terdaftar' });
  if (error.code === 'P2025') return res.status(404).json({ message: 'Data tidak ditemukan' });
  ...
}
```

- Express 4 tidak meneruskan rejection Promise otomatis, jadi `asyncRoute` mengubahnya menjadi `next(error)`.
- Zod → 400, konflik unik (P2002) → 409, record tidak ada (P2025) → 404. Error 500 dicatat di server dan klien hanya menerima pesan umum tanpa stack trace.

### d. Urutan middleware

CORS dan `express.json({ limit: '16kb' })` dipasang sebelum router; fallback 404 setelah router; `errorHandler` paling akhir. Pemisahan `createApp` dari `server.js` memungkinkan pengujian HTTP memakai database pengganti.

## 4. Perintah menjalankan

```bash
# Backend tetap berjalan di terminal lain; dari root repository:
node lampiran-kode-lengkap/scripts/demo.mjs
```

## 5. Hasil pengujian

> **Penting:** kolom "Hasil aktual" dan "Bukti" diisi dari hasil menjalankan di komputer sendiri. Laporan ini disusun tanpa menjalankan Docker/MySQL, jadi bagian tersebut sengaja tidak diisi dengan data karangan.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil | Jalankan `demo.mjs` | login 200, create 201, read 200, update 200, delete 204, read setelah delete 404; exit code 0 | _(isi)_ | _(screenshot terminal)_ |
| Gagal 1 | `POST /jadwal` sebagai admin dengan `kapasitas` 0, 501, 2.5, dan `"2"` | 400 `Input tidak valid` untuk semuanya | _(isi)_ | _(screenshot / curl)_ |
| Gagal 2 | Kirim JSON rusak ke `POST /jadwal` | 400 | _(isi)_ | _(screenshot)_ |
| Gagal 3 | `GET /jadwal/abc` dan `GET /api/v1/tidak-ada` | 400 (ID bukan angka) dan 404 `Route tidak ditemukan` | _(isi)_ | _(screenshot)_ |

## 6. Jawaban latihan implementasi

1. **Kapasitas 0, 501, pecahan, string.** 0 gagal pada `min(1)`, 501 gagal pada `max(500)`, pecahan gagal pada `int()`, dan string gagal karena `z.number()` tidak menerima string. Semuanya menghasilkan 400 dari `ZodError`.
2. **JSON rusak dan route tidak terdaftar.** `express.json` menolak body rusak sebelum router sehingga error 400 diteruskan ke `errorHandler`. Path yang tidak terdaftar jatuh ke fallback 404 setelah router.
3. **DELETE dan cascade.** `Peserta` memakai `onDelete: Cascade`, sehingga menghapus satu jadwal ikut menghapus seluruh pendaftarannya secara permanen. Pada proyek kelompok hal ini harus dijelaskan dan diberi konfirmasi di UI, atau diganti dengan soft delete bila riwayat pendaftaran perlu dipertahankan. _(Cek isi tabel `Peserta` di MySQL setelah DELETE dan catat hasilnya.)_

## 7. Jawaban pertanyaan penjelasan kode

**1. Dari mana input berasal dan di mana diperiksa?** Dari `req.body` (JSON), `req.params.id`, dan `req.query`; diperiksa di `app.js` oleh `jadwalSchema`, `idSchema`, dan `querySchema`, serta oleh `requireAuth`/`requireRole` untuk identitas dan izin.

**2. Fungsi mana yang mengubah data dan kapan respons tampil?** `db.jadwal.create`, `ubahJadwal` (PUT), dan `db.jadwal.delete` pada handler masing-masing. Respons (201/200/204) baru dikirim setelah operasi database selesai (`await`).

**3. Jika gagal sebelum dan sesudah penyimpanan?** Pada `POST /jadwal`, `jadwalSchema.parse` dijalankan sebelum `db.jadwal.create`; bila input salah, `ZodError` diteruskan `asyncRoute` ke `errorHandler` (400) dan tidak ada yang tersimpan. Bila gagal setelah `create` berhasil (mis. koneksi putus saat mengirim respons), data sudah tersimpan tetapi klien tidak menerima 201, sehingga klien jangan mengulang POST tanpa memeriksa daftar lebih dulu.

## 8. Kendala dan prasyarat

- Pengujian langsung belum dijalankan saat penulisan; isi kolom hasil aktual dan bukti setelah praktik.
- Prasyarat: Docker aktif, migrasi dan seed sudah dijalankan, backend berjalan di port 3000.

## 9. Kesimpulan

Validasi di server (Zod), pemetaan error terpusat, dan guard auth sebelum mutasi menjaga kontrak CRUD tetap konsisten: 400 untuk input salah, 404 untuk data tidak ada, 409 untuk konflik, dan 403/401 untuk akses.
