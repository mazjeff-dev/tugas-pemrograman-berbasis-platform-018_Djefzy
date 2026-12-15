# Tugas Mandiri 1 — HTTP Method

## 1. Tujuan
Memahami dan menguji penggunaan metode HTTP pada API, meliputi GET, POST, PUT, PATCH, dan DELETE.

## 2. Lingkungan Pengujian
- Aplikasi pengujian: Postman
- Server lokal: http://127.0.0.1:4000
- API yang digunakan: API praktikum

## 3. Hasil Pengujian

### A. GET
- Endpoint: `/get`
- Parameter: `nama=Umar&kelas=TI`
- Hasil: Berhasil mendapatkan respons HTTP 200 OK.
- Data yang diterima berisi parameter nama dan kelas.

### B. POST
- Endpoint: `/post`
- Body JSON:
  `{"nama":"Umar","kelas":"TI"}`
- Hasil: Berhasil mengirim data ke API.

### C. PUT
- Endpoint: `/put`
- Body JSON:
  `{"nama":"Umar","kelas":"TI","semester":3}`
- Hasil: Berhasil mengirim data untuk pengujian pembaruan menyeluruh.

### D. PATCH
- Endpoint: `/patch`
- Body JSON:
  `{"kelas":"TI"}`
- Hasil: Berhasil mengirim data untuk pengujian pembaruan sebagian.

### E. DELETE
- Endpoint: `/delete`
- Hasil: Berhasil mengirim permintaan DELETE.

### F. Status Code
Pengujian dilakukan menggunakan endpoint:
- `/status/200` — OK.
- `/status/201` — Created.
- `/status/400` — Bad Request.

### G. Headers
- Endpoint: `/headers`
- Hasil: Berhasil memperoleh informasi header permintaan HTTP.

### H. Query Parameter
- Endpoint: `/get?nama=Umar&kelas=TI`
- Hasil: API menerima dan menampilkan parameter `nama` dan `kelas`.

## 4. Perbandingan curl -i dan curl -s
- `curl -i` menampilkan header HTTP beserta isi respons, termasuk status HTTP dan Content-Type.
- `curl -s` menampilkan isi respons tanpa informasi progres transfer.
- Keduanya dapat digunakan untuk mengakses API, tetapi `curl -i` lebih sesuai untuk memeriksa informasi HTTP secara lengkap.

## 5. Kesimpulan
Pengujian menunjukkan bahwa API dapat menerima berbagai metode HTTP dan mengembalikan respons sesuai endpoint yang diuji. Pengujian ini membantu memahami fungsi metode HTTP, status code, headers, serta query parameter.
