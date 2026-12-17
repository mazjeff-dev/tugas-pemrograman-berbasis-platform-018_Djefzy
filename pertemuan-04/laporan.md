# Laporan Praktikum Pertemuan 4 — Database, Migrasi & Seed

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Mengganti array sementara Pertemuan 3 dengan MySQL (melalui Prisma) agar akun, jadwal, dan pendaftaran tetap tersimpan setelah server dimatikan. Hasil yang harus dapat diperagakan:

- API menampilkan pesan siap pada port 3000.
- `curl -i http://localhost:3000/api/v1/health` menghasilkan `200` dan `{"status":"ok"}`.
- Seed dapat dijalankan dua kali tanpa akun ganda.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `backend/prisma/schema.prisma` | Kontrak database: model `User`, `Jadwal`, `Peserta`, enum `Role` |
| `backend/prisma/seed.js` | Titik masuk perintah `npm run db:seed` |
| `backend/prisma/seed-data.js` | Fungsi `seedDemo` (hash password, upsert, transaksi) |
| `backend/prisma/fixtures.json` | Data fiktif: 3 akun, 6 jadwal (ID 1001–1006), 2 pendaftaran |
| `backend/src/db.js` | Satu instance `PrismaClient` bersama |
| `backend/src/server.js` | `$connect()` sebelum `listen`, penutupan koneksi saat SIGINT/SIGTERM |

> Catatan: pada pertemuan ini tidak ada perubahan kode yang saya lakukan; kodenya dipelajari dan diverifikasi. Bila ada file yang saya ubah saat latihan (misalnya nama pada seed), tambahkan di tabel ini.

## 3. Potongan fungsi penting dan alasannya

### a. Schema dan relasi (`schema.prisma`)

```prisma
model User {
  id           Int       @id @default(autoincrement())
  nim          String    @unique @db.VarChar(20)
  nama         String    @db.VarChar(100)
  passwordHash String
  role         Role      @default(MAHASISWA)
  peserta      Peserta[]
}

model Peserta {
  id       Int    @id @default(autoincrement())
  jadwalId Int
  userId   Int
  jadwal   Jadwal @relation(fields: [jadwalId], references: [id], onDelete: Cascade)
  user     User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([jadwalId, userId])
  @@index([userId])
}
```

Alasan dan penjelasan:

- `nim @unique` membuat database sendiri menolak NIM ganda, termasuk saat dua request berjalan bersamaan.
- `role` memakai enum dengan default `MAHASISWA`, jadi nilainya bukan teks bebas dari client.
- `Peserta` adalah tabel penghubung relasi satu-ke-banyak antara `User` dan `Jadwal`. Gabungan `@@unique([jadwalId, userId])` memastikan satu pengguna hanya bisa mendaftar sekali pada jadwal yang sama.
- `onDelete: Cascade` menghapus pendaftaran otomatis bila user atau jadwal induknya dihapus.

### b. Seed yang aman dijalankan berulang (`seed-data.js`)

```js
const stored = await tx.user.upsert({ where: { nim: user.nim }, update: {}, create: user });
...
await tx.jadwal.upsert({ where: { id: jadwal.id }, update: {}, create: jadwal });
...
if (jumlah < jadwal.kapasitas) await tx.peserta.create({ data: key });
```

Alasan dan penjelasan:

- `upsert` dengan `update: {}` membuat data hanya jika belum ada. Data lama (termasuk password yang sudah diubah) tidak ditimpa, sehingga seed bisa diulang tanpa akun ganda. Karena itu mengubah nama di fixture lalu menjalankan ulang seed tidak mengubah nama akun lama.
- Password disimpan sebagai hasil `bcrypt.hash(password, 10)`, bukan teks asli. Hash dihitung sebelum transaksi supaya koneksi database tidak menunggu pekerjaan CPU.
- Seluruh proses berjalan dalam satu `$transaction` berisolasi `Serializable`: jika satu langkah gagal, tidak ada data setengah jadi.
- Pendaftaran contoh hanya dibuat bila kapasitas jadwal masih cukup, agar seed ulang setelah latihan tidak melampaui kapasitas.

### c. Siklus koneksi (`db.js` dan `server.js`)

```js
export const db = new PrismaClient();
...
await db.$connect(); // Gagal sebelum listen jika database belum siap.
```

Alasan dan penjelasan: satu `PrismaClient` dipakai bersama agar koneksi tidak menumpuk (tidak dibuat baru di tiap route). Server menunggu `$connect()` sebelum menerima request, dan saat SIGINT/SIGTERM listener ditutup lebih dulu, baru koneksi database diputus.

### d. Migrasi vs generate

- `npm run generate` hanya membuat library client dari schema. Perintah ini tidak membuat tabel.
- `npm run db:deploy` menjalankan SQL migrasi yang sudah tersimpan, sehingga tabel benar-benar terbentuk.
- Untuk perubahan schema saat pengembangan: `npm run db:migrate -- --name nama_perubahan`, lalu commit folder `migrations`.

### e. Alamat database

Port host `3307` diteruskan ke port `3306` MySQL dalam container. Backend berjalan dari host, jadi memakai `localhost:3307`. Volume `mysql-data` menjaga data tetap ada saat container dibuat ulang.

## 4. Perintah menjalankan

```bash
cd lampiran-kode-lengkap
docker compose up -d --wait
cd backend
npm install
cp .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
# salin hasilnya ke JWT_SECRET di .env
npm run generate
npm run db:deploy
npm run db:seed
npm run dev
```

Verifikasi dari terminal lain:

```bash
curl -i http://localhost:3000/api/v1/health
```

## 5. Hasil pengujian

> **Penting:** kolom "Hasil aktual" dan "Bukti" harus diisi dari hasil menjalankan di komputer sendiri. Bagian ini sengaja tidak diisi dengan data karangan, karena laporan ini disusun tanpa menjalankan Docker/MySQL.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil 1 | `docker compose up -d --wait`, `npm run db:deploy`, `npm run db:seed`, `npm run dev`, lalu `curl -i http://localhost:3000/api/v1/health` | Konsol mencetak "API siap pada port 3000"; curl mengembalikan `200` dan `{"status":"ok"}` | _(isi)_ | _(screenshot terminal)_ |
| Berhasil 2 | Matikan API (Ctrl+C), nyalakan lagi, login dengan akun seed (mis. NIM `2026002` / `mhs123`) | Login tetap berhasil, bukti data tersimpan di MySQL, bukan di array JavaScript | _(isi)_ | _(screenshot/log login)_ |
| Berhasil 3 | Jalankan `npm run db:seed` dua kali | Tidak ada akun ganda; jumlah tetap 3 akun, 6 jadwal, 2 pendaftaran | _(isi)_ | _(screenshot hasil query / log seed)_ |
| Gagal 1 | Hentikan container MySQL (`docker compose stop`), lalu `npm run dev` | `$connect()` gagal sebelum `listen`; server tidak berjalan dan menampilkan galat koneksi | _(isi)_ | _(screenshot galat)_ |
| Gagal 2 | Ubah username/password di `DATABASE_URL` sehingga berbeda dengan compose | Akses ditolak oleh MySQL (access denied), server tidak mulai | _(isi)_ | _(screenshot galat)_ |

Catatan keselamatan data: bila akses ditolak, cocokkan dulu `DATABASE_URL` dengan compose. Jangan menghapus volume `mysql-data` untuk "memperbaiki" koneksi, karena volume tersebut memuat seluruh data.

## 6. Jawaban latihan implementasi

1. **Mematikan dan menyalakan API, lalu login ulang.** Akun seed tetap bisa dipakai karena akun tersimpan di tabel `User` pada MySQL (volume `mysql-data`), bukan di memori proses Node.js. Array sementara Pertemuan 3 hilang saat proses mati; database tidak.
2. **Mencocokkan SQL migrasi dengan schema.** Foreign key yang harus cocok: `Peserta.jadwalId → Jadwal.id` dan `Peserta.userId → User.id`, keduanya `ON DELETE CASCADE`, ditambah indeks unik `(jadwalId, userId)` dan indeks `userId`. _(Cocokkan dengan isi file di folder `prisma/migrations` milik Anda, lalu catat hasilnya di sini.)_
3. **Mengubah nama pada seed dan menjalankan ulang.** Nama akun lama tidak berubah karena `upsert` memakai `update: {}`; baris yang sudah ada hanya ditemukan (berdasarkan `nim`), tidak diperbarui. Seed adalah pengisi data awal, bukan perintah reset.

## 7. Jawaban pertanyaan penjelasan kode

**1. Dari mana input fitur ini berasal, dan di file mana input tersebut diperiksa?**
Input berasal dari `fixtures.json` (data fiktif) yang dibaca `seed-data.js`, serta dari `.env` (`DATABASE_URL`, `JWT_SECRET`, `PORT`) yang dibaca lewat `dotenv`. Pemeriksaan di tingkat data dilakukan oleh database sendiri melalui constraint di `schema.prisma` (`@unique`, enum `Role`, panjang `VarChar`, foreign key), dan oleh logika `seedDemo` (pengecekan peserta yang sudah ada dan kapasitas jadwal).

**2. Fungsi mana yang mengubah data atau state, dan kapan respons ditampilkan kepada pengguna?**
`seedDemo(db)` mengubah data (upsert `User`, `Jadwal`, create `Peserta`) di dalam `db.$transaction`. Pada `server.js`, `app.listen` baru mencetak "API siap pada port 3000" setelah `db.$connect()` berhasil, jadi pesan siap tampil hanya jika database dapat dijangkau. Respons ke klien (mis. `/api/v1/health`) baru bisa diterima sesudah server listen.

**3. Apa yang terjadi jika request gagal pada titik sebelum penyimpanan dan sesudah penyimpanan? (contoh: `seedDemo`)**
- *Sebelum penyimpanan:* jika hashing atau koneksi gagal sebelum transaksi dimulai, tidak ada data yang tertulis. Jika gagal di tengah transaksi, Prisma melakukan rollback sehingga tidak ada data setengah jadi.
- *Sesudah penyimpanan:* setelah transaksi commit, data sudah permanen. Kegagalan sesudahnya (mis. galat saat `console.log` atau saat memutus koneksi) tidak membatalkan data. Karena seed idempoten, menjalankannya lagi aman dan tidak menggandakan data.

## 8. Kendala dan prasyarat

- Laporan ini disusun dari analisis kode modul; pengujian langsung (Docker, MySQL, curl) belum dijalankan saat penulisan. Kolom "Hasil aktual" dan "Bukti" perlu diisi setelah praktik dijalankan.
- Prasyarat yang perlu dipenuhi: Docker aktif, Node.js dan npm terpasang, port 3000 dan 3307 tidak dipakai aplikasi lain, `.env` berisi `JWT_SECRET` hasil generate.
- Versi Prisma dipatok ke 6.19.3; jangan memasang Prisma mayor lain tanpa mengikuti panduan migrasinya.

## 9. Kesimpulan

Dengan Prisma dan MySQL, data akun, jadwal, dan pendaftaran kini bertahan melewati restart server. Schema menjadi kontrak yang menjaga integritas data (unik, relasi, enum), migrasi membuat tabel, dan seed yang idempoten (upsert, transaksi, cek kapasitas) memungkinkan data awal diisi berulang kali dengan aman.
