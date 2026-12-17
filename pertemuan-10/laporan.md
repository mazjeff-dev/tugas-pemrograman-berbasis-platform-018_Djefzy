# Laporan Praktikum Pertemuan 10 — Pencarian, Pagination & State

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Menambahkan pencarian, pagination, dan state loading/kosong/berhasil/gagal pada daftar jadwal. Hasil yang harus dapat diperagakan: setelah admin membuat minimal enam jadwal, tombol Berikutnya aktif pada limit lima; pencarian mengembalikan halaman ke 1; pencarian tanpa kecocokan menampilkan keadaan kosong; layout terbaca pada lebar 360 px.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `web/src/App.svelte` | `muat`, state `q`/`page`/`total`, tombol navigasi halaman |
| `web/src/style.css` | Layout responsif (flex wrap, `clamp`, media query 480 px) |
| `backend/src/app.js` | `querySchema`, `GET /jadwal` dengan `skip`/`take` |

## 3. Potongan fungsi penting dan alasannya

### a. Query menjadi URL

```ts
const hasil = await api<DaftarJadwal>(`/jadwal?q=${encodeURIComponent(q)}&page=${page}&limit=${limit}`);
```

`encodeURIComponent` melindungi spasi, `&`, dan karakter lain agar teks pencarian tetap satu parameter. Server membatasi `page` (1–10000) dan `limit` (1–100) lewat `querySchema` sehingga tidak bisa meminta data tanpa batas.

### b. Pagination di database

```js
const [data, total] = await db.$transaction([
  db.jadwal.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { id: 'desc' }, ... }),
  db.jadwal.count({ where }),
]);
```

`skip = (page-1)*limit`, `take = limit`, dan `orderBy id desc` menjaga urutan stabil. `count` memakai filter yang sama agar tombol halaman sesuai hasil pencarian. List dan count berada dalam satu transaksi, tetapi pagination offset masih dapat bergeser bila data berubah di antara dua request halaman (cursor lebih cocok untuk dataset besar).

### c. Reset halaman saat mencari

```ts
<form onsubmit={(event) => { event.preventDefault(); page = 1; void jalankan(muat); }}>
```

`page = 1` sebelum `muat` mencegah pengguna yang sebelumnya di halaman tinggi melihat daftar kosong padahal ada kecocokan di halaman pertama.

### d. State jaringan dan kunci daftar

`busy` mengisi `role="status"` dengan "Memproses…"; blok `{#each ...}{:else}` menampilkan keadaan kosong; `catch` mengisi pesan galat. Daftar memakai key `item.id` agar identitas DOM stabil ketika data berubah. Tombol Daftar dinonaktifkan bila kelas penuh atau sudah ada di `milikSaya`, sedangkan server tetap memeriksa kapasitas.

### e. Responsif

Flex wrap memindahkan input/tombol ke baris baru; `min-width:0` mencegah input melebarkan halaman; `clamp` menyesuaikan judul; media query mengurangi padding pada ponsel; label eksplisit dan `:focus-visible` membantu penggunaan keyboard.

## 4. Perintah menjalankan

```bash
npm --prefix lampiran-kode-lengkap/web run dev
npm --prefix lampiran-kode-lengkap/web run check
npm --prefix lampiran-kode-lengkap/web run build
```

## 5. Hasil pengujian

> Isi "Hasil aktual" dan "Bukti" dari hasil menjalankan sendiri.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil 1 | Admin membuat jadwal hingga total ≥ 6; klik Berikutnya | Halaman 2 tampil; "Halaman 2 · N jadwal" | _(isi)_ | _(screenshot)_ |
| Berhasil 2 | Pindah halaman lalu cari satu judul | Halaman kembali 1, hasil sesuai pencarian | _(isi)_ | _(screenshot)_ |
| Berhasil 3 | Cari judul berisi `&` | Request memakai `%26`, bukan parameter tambahan | _(isi)_ | _(screenshot Network)_ |
| Gagal 1 | Cari kata tanpa kecocokan | "Belum ada jadwal untuk pencarian ini." | _(isi)_ | _(screenshot)_ |
| Gagal 2 | Matikan backend lalu klik Cari | Pesan galat tampil; daftar lama dapat tetap terlihat | _(isi)_ | _(screenshot)_ |
| Aksesibilitas | Tab keyboard dan lebar 360 px | Label, fokus, pesan, tombol terbaca | _(isi)_ | _(screenshot)_ |

## 6. Jawaban latihan implementasi

1. **Judul berisi `&`.** `encodeURIComponent` mengubahnya menjadi `%26` sehingga server menerima satu parameter `q` utuh. _(Verifikasi URL di Network.)_
2. **Enam jadwal, pindah halaman, lalu cari.** Dengan limit 5 ada dua halaman; setelah pencarian `page` diset 1 sehingga hasil muncul dari halaman pertama.
3. **Keyboard dan 360 px.** Catat pada tabel di atas apakah urutan Tab logis, fokus terlihat, dan tidak ada scroll horizontal. _(Isi dari pengamatan Anda.)_

## 7. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** Dari field pencarian (`q`), state `page`, dan konstanta `limit`; diperiksa oleh `querySchema` (Zod) di `backend/src/app.js`.

**2. Fungsi yang mengubah state, kapan respons tampil?** `muat()` mengisi `daftar` dan `total` dari respons; UI diperbarui setelah `await` selesai, dengan "Memproses…" selama `busy`.

**3. Gagal sebelum/sesudah penyimpanan?** Pencarian dan pagination hanya membaca data, jadi tidak ada penyimpanan yang terdampak; bila `api()` gagal, `catch` pada `jalankan` menampilkan pesan dan state lama dipertahankan. Untuk mutasi (mis. `simpan`), kegagalan sesudah server menyimpan baru terlihat setelah `muat` ulang.

## 8. Kendala dan prasyarat

Belum dijalankan saat penulisan. Prasyarat: backend aktif, seed sudah dijalankan (enam jadwal), admin membuat tambahan jadwal bila perlu untuk menguji halaman kedua pada limit lima.

## 9. Kesimpulan

Pencarian dan pagination dikerjakan di server dengan batas input, sementara UI membedakan state memuat, kosong, berhasil, dan gagal serta tetap terbaca pada layar sempit.
