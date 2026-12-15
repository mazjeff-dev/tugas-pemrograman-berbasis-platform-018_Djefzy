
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
- Pengelompokan endpoint berdasarkan fungsi.
- Penggunaan parameter URL (`req.params`).
- Penggunaan query string (`req.query`).
- Penggunaan request body (`req.body`).
- Penerapan nested route menggunakan `mergeParams`.
- Penanganan endpoint yang tidak ditemukan.

## 3. Alur Praktikum

![Alur Praktikum Express](https://pemrograman-platform.vercel.app/images/p2/p2-praktikum-express.svg)

**Gambar 1.** Alur init → install → server → mock → router → nested → uji.

## 4. Struktur Folder Backend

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

Routing digunakan untuk menentukan respons server berdasarkan alamat URL dan metode HTTP yang diminta oleh pengguna.

Pada praktikum ini, router utama dipasang pada prefix `/api/v1`, kemudian router jadwal dan peserta dikelompokkan sesuai kebutuhan.

![Nested Route](https://pemrograman-platform.vercel.app/images/p2/p2-nested-route.svg)

**Gambar 2.** `/api/v1` (app.js) + `/jadwal` (index.js) + path lokal (jadwal.js) = URL akhir.

### Nested Route

Nested route digunakan untuk mengakses data peserta berdasarkan jadwal tertentu.

Router peserta menggunakan:

```javascript
express.Router({ mergeParams: true })
```

Penggunaan `mergeParams: true` memungkinkan router peserta menerima parameter `jadwalId` dari router induknya.

## 6. Daftar Endpoint

Base URL:

`http://localhost:3000/api/v1`

| Metode | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/v1` | Menampilkan pesan selamat datang |
| GET | `/api/v1/jadwal` | Menampilkan daftar jadwal |
| GET | `/api/v1/jadwal/jumlah-jadwal` | Menghitung jumlah jadwal |
| GET | `/api/v1/jadwal/:id` | Mengambil jadwal berdasarkan ID |
| POST | `/api/v1/jadwal` | Menambahkan jadwal |
| PUT | `/api/v1/jadwal/:id` | Mengubah jadwal |
| DELETE | `/api/v1/jadwal/:id` | Menghapus jadwal |
| GET | `/api/v1/jadwal/:jadwalId/peserta` | Menampilkan peserta berdasarkan jadwal |
| POST | `/api/v1/jadwal/:jadwalId/peserta` | Menambahkan peserta ke jadwal |
| GET | `/api/v1/jadwal/:jadwalId/peserta/:pesertaId` | Mengambil peserta berdasarkan ID dan jadwal |

**Catatan:** Endpoint `/jumlah-jadwal` harus didefinisikan sebelum endpoint `/:id` agar tidak dianggap sebagai parameter ID.

## 7. Alur Komunikasi Backend

![Alur Backend](https://pemrograman-platform.vercel.app/images/p2/p2-aws-backend-flow.png)

**Gambar 3.** Alur komunikasi Frontend → Backend → Database/Microservice/API → JSON.

## 8. Pengujian API

Pengujian dilakukan menggunakan server Express pada port 3000.

| No. | Pengujian | Hasil yang Diharapkan | Hasil Saya |
|---|---|---|---|
| 1 | GET `/api/v1` | 200 — Welcome to API v1 | Berhasil, 200 |
| 2 | GET `/api/v1/jadwal?status=aktif` | 200 — Menampilkan jadwal aktif | Berhasil |
| 3 | GET `/api/v1/jadwal/abc` | 400 — ID harus berupa angka | Belum dicatat |
| 4 | GET `/api/v1/jadwal/99` | 404 — Jadwal tidak ditemukan | Belum dicatat |
| 5 | POST `/api/v1/jadwal` | 201 — Jadwal berhasil ditambahkan | Belum dicatat |
| 6 | GET `/api/v1/jadwal/1/peserta` | 200 — Menampilkan peserta jadwal 1 | Belum dicatat |
| 7 | GET `/api/v1/jadwal/1/peserta/103` | 404 — Peserta bukan milik jadwal tersebut | Belum dicatat |
| 8 | GET `/api/v1/alamat-salah` | 404 — Endpoint tidak ditemukan | Belum dicatat |

## 9. Contoh Pengujian Menggunakan cURL

Menampilkan pesan selamat datang:

```bash
curl http://localhost:3000/api/v1
```

Menampilkan jadwal aktif:

```bash
curl "http://localhost:3000/api/v1/jadwal?status=aktif"
```

Menampilkan jadwal berdasarkan ID:

```bash
curl http://localhost:3000/api/v1/jadwal/1
```

Menghitung jumlah jadwal:

```bash
curl http://localhost:3000/api/v1/jadwal/jumlah-jadwal
```

Menambahkan jadwal:

```bash
curl -X POST http://localhost:3000/api/v1/jadwal \
-H "Content-Type: application/json" \
-d "{\"mataKuliah\":\"Keamanan Aplikasi\",\"status\":\"aktif\"}"
```

Menampilkan peserta berdasarkan jadwal:

```bash
curl http://localhost:3000/api/v1/jadwal/1/peserta
```

## 10. Dokumentasi Screenshot

Screenshot pengujian disimpan di folder:

`docs/screenshots/`

Daftar screenshot yang perlu dilampirkan:

| Nama File | Keterangan |
|---|---|
| `p2-01-welcome.png` | GET `/api/v1` berhasil |
| `p2-02-filter.png` | Filter jadwal aktif |
| `p2-05-post.png` | POST jadwal berhasil |
| `p2-06-nested.png` | Nested route peserta |
| `p2-07-negatif.png` | Pengujian respons kesalahan |

## 11. Penanganan Kesalahan

Penanganan kesalahan dilakukan agar API memberikan respons yang sesuai ketika terjadi permintaan yang tidak valid atau ketika data tidak ditemukan.

Beberapa status HTTP yang digunakan:

| Status | Keterangan |
|---|---|
| 200 | Permintaan berhasil |
| 201 | Data berhasil dibuat |
| 400 | Permintaan tidak valid |
| 404 | Data atau endpoint tidak ditemukan |

## 12. Catatan ATLAS

Pada praktikum ini, endpoint atau data yang tidak ditemukan menggunakan status HTTP 404.

Hal tersebut mengikuti ketentuan praktikum, meskipun pada materi atau sistem ATLAS lama dapat ditemukan respons kesalahan yang berbeda.

## 13. Kesimpulan

Berdasarkan praktikum Express Routing, dapat dipahami bahwa penggunaan router membantu mengatur endpoint API agar lebih terstruktur dan mudah dikelola.

Penggunaan `req.params`, `req.query`, dan `req.body` membantu server menerima berbagai jenis data dari permintaan pengguna. Selain itu, nested route dan `mergeParams` memungkinkan pengelompokan endpoint berdasarkan hubungan antar-data.

Praktikum ini menjadi dasar dalam membangun aplikasi backend menggunakan Node.js dan Express.js.
