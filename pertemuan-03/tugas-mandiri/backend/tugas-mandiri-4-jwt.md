# TUGAS MANDIRI 4

## Pengujian JSON Web Token (JWT)

### 1. Tujuan

Pengujian ini bertujuan memahami cara kerja JSON Web Token (JWT) sebagai mekanisme autentikasi pengguna, memeriksa isi payload token, dan membuktikan bahwa server dapat menolak token yang telah dimodifikasi.

### 2. Proses Login dan Penerbitan Token

Pengujian dilakukan menggunakan API praktikum dengan alamat `http://localhost:3000`.

Akun yang digunakan:

| Keterangan | Nilai |
|---|---|
| NIM | 2026002 |
| Nama | Mahasiswa |
| Role | MAHASISWA |
| Endpoint login | POST /api/v1/auth/login |
| Hasil | HTTP 200 — Login berhasil |

Setelah login berhasil, server menerbitkan sebuah token JWT. Token tersebut digunakan untuk mengakses endpoint yang memerlukan autentikasi.

**Catatan keamanan:** Token asli tidak dicantumkan dalam laporan karena merupakan informasi autentikasi.

### 3. Pemeriksaan Payload JWT

Token diperiksa menggunakan situs JWT.io. Hasil pemeriksaan menunjukkan beberapa klaim berikut:

| Klaim | Nilai | Penjelasan |
|---|---|---|
| id | 2 | Identitas pengguna pada sistem. |
| nim | 2026002 | Nomor induk mahasiswa. |
| role | MAHASISWA | Peran pengguna dalam aplikasi. |
| iat | 1797417334 | Waktu token diterbitkan. |
| exp | 1797420934 | Waktu token kedaluwarsa. |
**Catatan mengenai klaim JWT:**
Payload token aktual pada pengujian ini menggunakan klaim `id`, `nim`, dan `role`. Token juga memiliki klaim standar `iat` dan `exp`. Klaim `sub` tidak terdapat dalam token yang diterbitkan oleh implementasi backend praktikum ini.

Token memiliki masa berlaku selama satu jam, berdasarkan selisih waktu antara `iat` dan `exp`.

### 4. Pengujian Token Asli

Token asli digunakan untuk mengakses endpoint:

`GET /api/v1/auth/me`

Hasil pengujian:

| Keterangan | Hasil |
|---|---|
| Token | Asli |
| Endpoint | GET /api/v1/auth/me |
| Status HTTP | 200 |
| Respons | Profil pengguna berhasil diambil |
| NIM | 2026002 |
| Role | MAHASISWA |

Hasil ini menunjukkan bahwa token asli diterima oleh server dan identitas pengguna berhasil diverifikasi.

### 5. Pengujian Token yang Dimodifikasi

Pada pengujian kedua, satu karakter pada bagian tanda tangan (signature) token diubah. Token yang telah dimodifikasi kemudian digunakan untuk mengakses endpoint yang sama.

Hasil pengujian:

| Keterangan | Hasil |
|---|---|
| Token | Dimodifikasi |
| Endpoint | GET /api/v1/auth/me |
| Status HTTP | 401 |
| Respons | Token ditolak |
| Kesimpulan | Tanda tangan token tidak valid |

Hasil ini membuktikan bahwa server melakukan verifikasi tanda tangan JWT. Token yang telah dimodifikasi tidak dapat digunakan untuk mengakses endpoint yang dilindungi.

### 6. Dokumentasi Pengujian

Bukti pengujian yang disertakan:

1. `7-jwt-payload.png` — tangkapan layar payload JWT dari JWT.io.

2\. Hasil pengujian token asli yang memperoleh HTTP 200.

3\. Hasil pengujian token modifikasi yang memperoleh HTTP 401.

### 7. Kesimpulan

JWT digunakan untuk membawa informasi identitas dan peran pengguna dalam bentuk token yang ditandatangani. Klaim `iat` menunjukkan waktu penerbitan token, sedangkan `exp` menunjukkan waktu kedaluwarsa.

Berdasarkan pengujian, token asli berhasil digunakan untuk mengambil profil pengguna dengan status HTTP 200. Sementara itu, token yang tanda tangannya telah dimodifikasi ditolak oleh server dengan status HTTP 401.

Dengan demikian, pengujian membuktikan bahwa mekanisme autentikasi JWT pada API praktikum dapat memverifikasi keaslian token sebelum memberikan akses kepada pengguna.
