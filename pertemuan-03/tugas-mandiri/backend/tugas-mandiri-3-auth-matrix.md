# TUGAS MANDIRI 3
## Matriks Authentication dan Authorization pada Proyek RuangKu

### 1. Deskripsi Proyek

RuangKu merupakan aplikasi peminjaman ruangan kampus yang membantu mahasiswa dan dosen mencari ruangan serta mengajukan peminjaman. Sistem memiliki tiga peran pengguna, yaitu Admin, Mahasiswa, dan Dosen.

Matriks berikut merupakan rancangan hak akses berdasarkan kebutuhan aplikasi RuangKu. Implementasi autentikasi dan otorisasi yang sudah tersedia pada backend praktikum digunakan sebagai dasar pembahasan.

### 2. Daftar Peran Pengguna

| Peran | Keterangan |
|---|---|
| ADMIN | Mengelola data ruangan dan memproses pengajuan peminjaman. |
| MAHASISWA | Melihat ruangan dan mengajukan peminjaman. |
| DOSEN | Melihat ruangan dan mengajukan peminjaman. |

### 3. Matriks Hak Akses

| No. | Fitur | Endpoint | Admin | Mahasiswa | Dosen |
|---|---|---|---|---|---|
| 1 | Login | POST /api/v1/auth/login | Ya | Ya | Ya |
| 2 | Melihat profil sendiri | GET /api/v1/auth/me | Ya | Ya | Ya |
| 3 | Melihat daftar ruangan | GET /api/v1/rooms (rancangan) | Ya | Ya | Ya |
| 4 | Mengajukan peminjaman | POST /api/v1/bookings (rancangan) | Ya | Ya | Ya |
| 5 | Melihat data peminjaman | GET /api/v1/bookings (rancangan) | Semua data | Data sendiri | Data sendiri |
| 6 | Mengelola data ruangan | POST /api/v1/rooms (rancangan) | Ya | Tidak | Tidak |
| 7 | Melihat rekap sistem | GET /api/v1/admin/rekap | Ya | Tidak | Tidak |

**Keterangan implementasi:**
- `POST /api/v1/auth/login`, `GET /api/v1/auth/me`, dan `GET /api/v1/admin/rekap` tersedia pada backend praktikum.
- Endpoint ruangan dan peminjaman pada tabel merupakan rancangan kebutuhan aplikasi RuangKu, bukan endpoint yang sudah tersedia pada backend praktikum.
- Endpoint rekap admin dilindungi middleware `requireAuth` dan `requireRole('ADMIN')`.

### 4. Perbedaan Authentication dan Authorization

**Authentication** adalah proses memverifikasi identitas pengguna yang ingin masuk ke dalam sistem. Contohnya, pengguna memasukkan NIM dan kata sandi untuk melakukan login. Backend memeriksa data pengguna dan menerbitkan token JWT jika login berhasil.

**Authorization** adalah proses menentukan hak akses pengguna setelah identitasnya berhasil diverifikasi. Contohnya, hanya pengguna dengan role ADMIN yang dapat mengakses endpoint rekap admin.

### 5. Perbedaan HTTP 401 dan HTTP 403

| Status | Pengertian | Contoh |
|---|---|---|
| 401 Unauthorized | Pengguna belum memberikan token yang valid atau token tidak valid/kedaluwarsa. | Mengakses `/api/v1/auth/me` tanpa token. |
| 403 Forbidden | Pengguna sudah terautentikasi, tetapi tidak memiliki hak akses. | Mahasiswa mengakses `/api/v1/admin/rekap`. |

### 6. Risiko Jika Endpoint Hanya Menggunakan requireAuth

Jika endpoint penambahan ruangan hanya menggunakan `requireAuth` tanpa `requireRole`, setiap pengguna yang memiliki token valid dapat mencoba menambahkan ruangan, termasuk mahasiswa dan dosen.

Hal tersebut menyebabkan hak akses tidak dibatasi sesuai peran. Untuk mencegahnya, endpoint pengelolaan ruangan harus menggunakan `requireAuth` dan `requireRole('ADMIN')`.

### 7. Kesimpulan

Authentication memastikan identitas pengguna melalui token JWT, sedangkan authorization memastikan pengguna hanya dapat mengakses fitur sesuai perannya. Middleware `requireAuth` dan `requireRole` bekerja bersama untuk menerapkan pembatasan akses. Dalam proyek RuangKu, pembagian hak akses diperlukan agar pengelolaan ruangan dan peminjaman dapat dilakukan secara aman dan teratur.
