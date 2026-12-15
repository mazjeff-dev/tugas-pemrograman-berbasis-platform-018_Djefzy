# Dokumentasi Express Routing — Pertemuan 2

## 1. Identitas

| Keterangan | Informasi |
|---|---|
| Jenis pengerjaan | Individu |
| Nama | Romeo Djefzy Romadhoni |
| NIM | 2024520022 |
| Universitas | Universitas Madura (UNIRA) |
| Peran | Pengembang |
| Repository | tugas-pemrograman-berbasis-platform-018_Djefzy |
| Base URL | `http://localhost:3000/api/v1` |

## 2. Tujuan Praktikum

Praktikum ini bertujuan memahami penggunaan Express Routing pada aplikasi backend menggunakan Node.js dan Express.js.

Materi yang dipelajari meliputi:
- Pembuatan server Express.
- Penggunaan router.
- Pengelompokan endpoint.
- Penggunaan parameter URL (`req.params`).
- Penggunaan query string (`req.query`).
- Penggunaan request body (`req.body`).
- Penerapan nested route menggunakan `mergeParams`.
- Penanganan kesalahan dan endpoint yang tidak ditemukan.

## 3. Alur Praktikum

![Alur Praktikum Express](https://pemrograman-platform.vercel.app/images/p2/p2-praktikum-express.svg)

**Gambar 1.** Alur init → install → server → mock → router → nested → uji.

## 4. Struktur Folder Backend

Struktur backend yang digunakan:

```text
backend/
├── package.json
├── package-lock.json
└── src/
    ├── app.js
    ├── server.js
    ├── data/
    │   └── mock.js
    └── routes/
        ├── index.js
        ├── jadwal.js
        └── peserta.js
```

## 5. Konsep Routing

Routing digunakan untuk menentukan respons server berdasarkan alamat URL dan metode HTTP yang diminta pengguna.

Pada praktikum ini, router utama dipasang pada prefix `/api/v1`. Router jadwal kemudian dipasang pada `/jadwal`, sedangkan router peserta dipasang sebagai nested route di dalam router jadwal.

![Nested Route](https://pemrograman-platform.vercel.app/images/p2/p2-nested-route.svg)

**Gambar 2.** `/api/v1` (app.js) + `/jadwal` (index.js) + path lokal (jadwal.js) = URL akhir.

### Nested Route

Nested route digunakan untuk mengakses data peserta berdasarkan jadwal tertentu.

Pada `src/routes/jadwal.js`, router peserta dipasang menggunakan:

```javascript
const pesertaRouter = require('./peserta');
router.use('/:jadwalId/peserta', pesertaRouter);
```

Pada `src/routes/peserta.js`, digunakan:

```javascript
const router = express.Router({ mergeParams: true });
```

Penggunaan `mergeParams: true` memungkinkan router peserta menerima parameter `jadwalId` dari router induknya.

## 6. Daftar Endpoint

Base URL:

`http://localhost:3000/api/v1`

| Metode | Endpoint | Input | Hasil yang diharapkan |
|---|---|---|---|
| GET | `/api/v1` | - | 200 — Welcome to API v1 |
| GET | `/api/v1/jadwal` | `req.query` | 200 — Daftar jadwal |
| GET | `/api/v1/jadwal/jumlah-jadwal` | Data jadwal | 200 — Jumlah jadwal |
| GET | `/api/v1/jadwal/:id` | `req.params.id` | 200 — Detail jadwal; 400 jika ID bukan angka; 404 jika tidak ditemukan |
| POST | `/api/v1/jadwal` | `req.body` | 201 — Jadwal berhasil ditambahkan; 400 jika `mataKuliah` kosong |
| PUT | `/api/v1/jadwal/:id` | Parameter dan body | 200 — Jadwal diperbarui; 404 jika tidak ditemukan |
| DELETE | `/api/v1/jadwal/:id` | `req.params.id` | 200 — Jadwal dihapus; 404 jika tidak ditemukan |
| GET | `/api/v1/jadwal/:jadwalId/peserta` | `req.params.jadwalId` | 200 — Daftar peserta; 404 jika jadwal tidak ditemukan |
| POST | `/api/v1/jadwal/:jadwalId/peserta` | Parameter dan body | 201 — Peserta ditambahkan; 400 jika NIM atau nama kosong; 404 jika jadwal tidak ditemukan |
| GET | `/api/v1/jadwal/:jadwalId/peserta/:pesertaId` | Dua parameter URL | 200 — Detail peserta; 404 jika peserta tidak ditemukan pada jadwal tersebut |

**Catatan:** Endpoint `/jumlah-jadwal` harus didefinisikan sebelum endpoint `/:id` agar tidak dianggap sebagai parameter ID.

## 7. Alur Komunikasi Backend

![Alur Backend](https://pemrograman-platform.vercel.app/images/p2/p2-aws-backend-flow.png)

**Gambar 3.** Alur komunikasi Frontend → Backend → Database/Microservice/API → JSON.

Pada praktikum ini, data sementara disimpan menggunakan mock data pada `src/data/mock.js`. Backend menerima permintaan, memproses data, kemudian mengirimkan respons dalam format JSON.

## 8. Pengujian API

Pengujian dilakukan menggunakan server Express pada port 3000.

| No. | Pengujian | Hasil yang diharapkan | Hasil saya |
|---|---|---|---|
| 1 | GET `/api/v1` | 200 — Welcome to API v1 | Berhasil, 200 |
| 2 | GET `/api/v1/jadwal?status=aktif` | 200 — Hanya jadwal aktif | Berhasil |
| 3 | GET `/api/v1/jadwal/abc` | 400 — ID harus berupa angka | Belum diuji |
| 4 | GET `/api/v1/jadwal/99` | 404 — Jadwal tidak ditemukan | Belum diuji |
| 5 | POST `/api/v1/jadwal` | 201 — Jadwal baru berhasil dibuat | Belum diuji |
| 6 | GET `/api/v1/jadwal/1/peserta` | 200 — Peserta jadwal 1 | Belum diuji |
| 7 | GET `/api/v1/jadwal/1/peserta/103` | 404 — Peserta tidak ditemukan pada jadwal tersebut | Belum diuji |
| 8 | GET `/api/v1/alamat-salah` | 404 — Endpoint tidak ditemukan | Belum diuji |

Catatan: Hasil pada kolom "Hasil saya" mencatat pengujian yang telah diketahui. Pengujian yang belum dilakukan tidak dinyatakan berhasil.

## 9. Contoh Pengujian Menggunakan cURL

### Menampilkan pesan selamat datang

```bash
curl http://localhost:3000/api/v1
```

### Menampilkan jadwal aktif

```bash
curl "http://localhost:3000/api/v1/jadwal?status=aktif"
```

### Menampilkan jadwal berdasarkan ID

```bash
curl http://localhost:3000/api/v1/jadwal/1
```

### Menghitung jumlah jadwal

```bash
curl http://localhost:3000/api/v1/jadwal/jumlah-jadwal
```

### Menambahkan jadwal

```bash
curl -X POST http://localhost:3000/api/v1/jadwal \
-H "Content-Type: application/json" \
-d "{\"mataKuliah\":\"Keamanan Aplikasi\",\"status\":\"aktif\"}"
```

### Menampilkan peserta berdasarkan jadwal

```bash
curl http://localhost:3000/api/v1/jadwal/1/peserta
```

### Menambahkan peserta ke jadwal

```bash
curl -X POST http://localhost:3000/api/v1/jadwal/1/peserta \
-H "Content-Type: application/json" \
-d "{\"nim\":\"2026004\",\"nama\":\"Dina\"}"
```

## 10. Penanganan Kesalahan

Penanganan kesalahan dilakukan agar API memberikan respons yang sesuai ketika terjadi permintaan tidak valid atau data tidak ditemukan.

| Status HTTP | Keterangan |
|---|---|
| 200 | Permintaan berhasil |
| 201 | Data berhasil dibuat |
| 400 | Permintaan tidak valid |
| 404 | Data atau endpoint tidak ditemukan |

Contoh penanganan kesalahan:
- ID jadwal bukan angka menghasilkan status 400.
- Jadwal yang tidak ditemukan menghasilkan status 404.
- Data mata kuliah yang kosong menghasilkan status 400.
- Peserta yang tidak ditemukan pada jadwal tertentu menghasilkan status 404.
- Endpoint yang tidak tersedia menghasilkan status 404 melalui middleware fallback di `app.js`.

## 11. Catatan ATLAS

Pada praktikum ini, endpoint atau data yang tidak ditemukan menggunakan status HTTP 404.

Hal tersebut mengikuti ketentuan praktikum, meskipun pada materi atau sistem ATLAS lama dapat ditemukan respons kesalahan yang berbeda.

## 12. Kesimpulan

Berdasarkan praktikum Express Routing, dapat dipahami bahwa penggunaan router membantu mengatur endpoint API agar lebih terstruktur dan mudah dikelola.

Penggunaan `req.params`, `req.query`, dan `req.body` membantu server menerima berbagai jenis data dari permintaan pengguna. Selain itu, nested route dan `mergeParams` memungkinkan pengelompokan endpoint berdasarkan hubungan antar-data.

Praktikum ini menjadi dasar dalam membangun aplikasi backend menggunakan Node.js dan Express.js.
