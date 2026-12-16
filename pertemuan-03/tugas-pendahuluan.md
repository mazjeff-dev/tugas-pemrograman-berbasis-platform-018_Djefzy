# Tugas Pendahuluan Pertemuan 03

**Nama:** Djefzy Romadhoni
**NIM:** 2024520022
**Universitas:** Universitas Madura (UNIRA)

## Soal 1 — Perbandingan Bootstrap dan Tailwind

Pada Bootstrap, kartu dapat dibuat menggunakan class `.card` dan `.card-body`, sedangkan tombol menggunakan `.btn` beserta variasinya seperti `.btn-primary`. Pada Tailwind CSS, kartu disusun menggunakan class utility seperti `bg-white`, `rounded-xl`, `p-6`, dan `shadow-md`, sedangkan tombol dapat menggunakan `bg-blue-600`, `text-white`, `px-4`, dan `py-2`.

Menurut saya, Bootstrap lebih mudah digunakan oleh pemula karena komponen seperti kartu dan tombol sudah memiliki class siap pakai. Tailwind membutuhkan pemahaman terhadap beberapa class utility, tetapi memberikan kebebasan lebih besar untuk mengatur tampilan.

## Soal 2 — Rancangan Kartu Biodata dengan Dua Pendekatan

Rancangan kartu memuat foto profil, nama Citra, NIM 2026002, dan tombol Lihat Profil. Kedua pendekatan menggunakan isi dan susunan informasi yang sama.

### A. Versi component-based

Contoh struktur HTML:

```html
<div class="card">
  <img src="https://placehold.co/96x96" alt="Foto Citra">
  <h2>Citra</h2>
  <p>NIM: 2026002</p>
  <button class="btn">Lihat Profil</button>
</div>
```

Contoh CSS:

```css
.card {
  padding: 20px;
  border-radius: 12px;
  background: white;
  text-align: center;
}

.card img {
  width: 96px;
  border-radius: 50%;
}

.card h2 {
  margin-bottom: 8px;
}

.btn {
  padding: 10px 16px;
  color: white;
  background: blue;
  border: 0;
  border-radius: 8px;
}
```

Jumlah aturan CSS: **4 blok aturan**, yaitu `.card`, `.card img`, `.card h2`, dan `.btn`.

### B. Versi utility-first

Contoh struktur HTML:

```html
<div class="mx-auto rounded-xl bg-white p-5 text-center shadow-md">
  <img
    src="https://placehold.co/96x96"
    alt="Foto Citra"
    class="mx-auto h-24 w-24 rounded-full"
  >
  <h2 class="mb-2 font-bold">Citra</h2>
  <p class="mb-4 text-gray-600">NIM: 2026002</p>
  <button class="rounded-lg bg-blue-600 px-4 py-2 text-white">
    Lihat Profil
  </button>
</div>
```

Jumlah class utility: **17 penggunaan class** pada contoh HTML tersebut.

Menurut saya, versi component-based lebih mudah diubah warnanya secara seragam karena cukup mengubah aturan CSS pada class komponen yang digunakan bersama.

## Soal 3 — Mengamati Isi Token JWT

Token pada soal terdiri atas **3 bagian**, yaitu header, payload, dan signature. Ketiganya dipisahkan oleh tanda titik (`.`).

Data yang terlihat pada payload token contoh adalah:

- `sub`: identitas subjek atau pengguna.
- `name`: nama pengguna, yaitu John Doe.
- `iat`: waktu penerbitan token.

Password tidak boleh disimpan dalam payload JWT karena payload dapat dibaca oleh siapa pun yang memperoleh token. JWT bukan tempat untuk menyimpan informasi rahasia; password harus disimpan dalam bentuk hash pada penyimpanan server.

## Soal 4 — Analogi Gerbang Kampus

Ketika memasuki gerbang UNIRA, petugas memeriksa kartu identitas atau KTM untuk memastikan bahwa orang tersebut benar-benar mahasiswa atau anggota kampus. Pemeriksaan identitas tersebut merupakan contoh authentication (autentikasi).

Ketika seseorang ingin masuk ke ruang server laboratorium, petugas memeriksa apakah orang tersebut memiliki izin atau peran yang sesuai. Pemeriksaan izin tersebut merupakan authorization (otorisasi).

Contohnya, seorang mahasiswa berhasil menunjukkan KTM dan dinyatakan sebagai mahasiswa yang sah, tetapi tetap tidak diizinkan masuk ke ruang server karena tidak memiliki hak akses sebagai petugas laboratorium.

## Soal 5 — Peran dalam Aplikasi RuangKu

Aplikasi yang saya gunakan sebagai contoh adalah RuangKu, yaitu aplikasi peminjaman ruang kampus. Tiga peran pengguna yang digunakan adalah:

1. **Mahasiswa:** dapat melihat daftar ruang dan mengajukan peminjaman ruangan.
2. **Dosen:** dapat melihat ruang dan mengajukan peminjaman untuk kegiatan perkuliahan.
3. **Admin:** dapat mengelola data ruang, memeriksa pengajuan, dan mengelola peminjaman.

Contoh fitur khusus admin adalah mengelola data ruang kampus. Mahasiswa dan dosen tidak boleh mengakses fitur tersebut karena hak aksesnya berbeda.

| Keadaan | Respons | Alasan |
|---|---|---|
| Pengguna belum login atau tidak menyertakan token yang valid | `401 Unauthorized` | Identitas pengguna belum berhasil diverifikasi. |
| Pengguna sudah login dengan token valid, tetapi tidak memiliki izin | `403 Forbidden` | Identitas sudah diketahui, tetapi perannya tidak memiliki hak untuk mengakses fitur tersebut. |

Dengan demikian, `401` digunakan untuk masalah autentikasi, sedangkan `403` digunakan ketika autentikasi berhasil tetapi otorisasi tidak mengizinkan akses.
