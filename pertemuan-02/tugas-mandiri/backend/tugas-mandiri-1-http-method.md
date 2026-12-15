# Tugas Mandiri 1 — HTTP Method

## 1. Tujuan
Memahami penggunaan metode HTTP GET, POST, PUT, PATCH, dan DELETE serta cara API menerima permintaan dan mengembalikan respons.

## 2. Lingkungan Pengujian
- API praktikum: `http://127.0.0.1:4000`
- Aplikasi pengujian: Postman
- Verifikasi tambahan: PowerShell
- Format data: JSON

## 3. Hasil Pengujian

### A. GET
- Metode: GET
- URL lengkap: `http://127.0.0.1:4000/get?nama=Umar&kelas=TI`
- Tujuan: Mengambil data berdasarkan parameter URL.
- Data yang dikirim: `nama=Umar` dan `kelas=TI`.
- Status code: `200 OK`.
- Isi respons: `method` bernilai GET, `args` berisi nama Umar dan kelas TI, `json` bernilai null, dan `url` menunjukkan alamat permintaan.
- Penjelasan: API menerima parameter melalui URL dan mengembalikannya pada bagian `args`.

### B. POST
- Metode: POST
- URL lengkap: `http://127.0.0.1:4000/post`
- Tujuan: Mengirim data melalui body permintaan.
- Data JSON: `{"nama":"Umar","kelas":"TI"}`
- Status code: `200 OK`.
- Isi respons: `method` bernilai POST dan bagian `json` berisi nama Umar serta kelas TI.
- Penjelasan: API menerima data JSON melalui body permintaan.

### C. PUT
- Metode: PUT
- URL lengkap: `http://127.0.0.1:4000/put`
- Tujuan: Menguji pengiriman data untuk pembaruan menyeluruh.
- Data JSON: `{"nama":"Umar","kelas":"TI","semester":3}`
- Status code: `200 OK`.
- Isi respons: `method` bernilai PUT dan bagian `json` berisi nama, kelas, serta semester.
- Penjelasan: API menerima seluruh data JSON yang dikirim.

### D. PATCH
- Metode: PATCH
- URL lengkap: `http://127.0.0.1:4000/patch`
- Tujuan: Menguji pengiriman data untuk pembaruan sebagian.
- Data JSON: `{"kelas":"TI"}`
- Status code: `200 OK`.
- Isi respons: `method` bernilai PATCH dan bagian `json` berisi kelas TI.
- Penjelasan: API menerima data JSON yang hanya berisi satu field.

### E. DELETE
- Metode: DELETE
- URL lengkap: `http://127.0.0.1:4000/delete`
- Tujuan: Menguji pengiriman permintaan DELETE.
- Data JSON: `{}`
- Status code: `200 OK`.
- Isi respons: `method` bernilai DELETE dan bagian `json` berupa objek kosong.
- Penjelasan: API menerima permintaan DELETE.

**Catatan:** Endpoint `/post`, `/put`, `/patch`, dan `/delete` merupakan endpoint echo untuk latihan. Endpoint tersebut hanya mengembalikan data permintaan dan tidak melakukan perubahan atau penghapusan data permanen.

## 4. Ringkasan Hasil Pengujian

| Metode | Endpoint | Status Code |
|---|---|---|
| GET | `/get?nama=Umar&kelas=TI` | 200 |
| POST | `/post` | 200 |
| PUT | `/put` | 200 |
| PATCH | `/patch` | 200 |
| DELETE | `/delete` | 200 |

## 5. Pengujian Status Code, Headers, dan Query Parameter

### A. Status Code
Pengujian dilakukan menggunakan endpoint:
- `/status/200` — OK.
- `/status/201` — Created.
- `/status/400` — Bad Request.

### B. Headers
- Endpoint: `/headers`
- Hasil: API mengembalikan informasi header permintaan HTTP.
- Penjelasan: Header memberikan informasi tambahan mengenai permintaan, seperti jenis konten dan identitas klien.

### C. Query Parameter
- URL: `http://127.0.0.1:4000/get?nama=Umar&kelas=TI`
- Hasil: API menerima parameter `nama` dan `kelas`.
- Penjelasan: Query parameter digunakan untuk mengirim informasi melalui bagian URL.

## 6. Perbandingan curl -i dan curl -s
- `curl -i` menampilkan header HTTP beserta isi respons, termasuk status HTTP dan Content-Type.
- `curl -s` menampilkan isi respons tanpa informasi progres transfer.
- `curl -i` berguna untuk memeriksa informasi respons HTTP secara lengkap, sedangkan `curl -s` berguna ketika hanya membutuhkan isi respons.

## 7. Kesimpulan
Berdasarkan pengujian, API praktikum berhasil menerima permintaan menggunakan metode GET, POST, PUT, PATCH, dan DELETE dengan status HTTP 200 OK. GET menggunakan parameter URL, sedangkan metode lainnya diuji menggunakan body JSON. Pengujian ini membantu memahami fungsi metode HTTP, status code, headers, dan query parameter.