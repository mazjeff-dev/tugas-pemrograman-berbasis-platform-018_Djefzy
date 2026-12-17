# Laporan Praktikum Pertemuan 9 — Form, Login & CRUD Web

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Menghubungkan form login, pemeriksaan profil, dan CRUD admin ke API yang sama dengan client mobile. Hasil yang harus dapat diperagakan: login admin `2026001/admin123` menampilkan form tambah, ubah, hapus; login mahasiswa `2026002/mhs123` menampilkan tombol daftar; refresh halaman menghapus sesi di memori sehingga pengguna harus login lagi.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `web/src/App.svelte` | State reaktif, form login, CRUD admin, daftar/batal, guard UI |
| `web/src/lib/api.ts` | Helper HTTP bersama (token, JSON, timeout, `ApiError`) |

## 3. Potongan fungsi penting dan alasannya

### a. State reaktif (`$state`)

```ts
let user = $state<User | null>(null);
let token = $state('');
let daftar = $state<Jadwal[]>([]);
let busy = $state(false);
const limit = 5;
```

Variabel yang berubah memakai `$state`; saat hasil API dimasukkan ke state, Svelte memperbarui bagian DOM yang bergantung padanya. `limit` konstanta sehingga tidak perlu rune.

### b. Login tanpa reload

```ts
async function login(event: SubmitEvent) {
  event.preventDefault();
  await jalankan(async () => {
    const hasil = await api<{ token: string; user: User }>('/auth/login', '', 'POST', { nim, password });
    token = hasil.token;
    user = (await api<{ data: User }>('/auth/me', token)).data;
    password = ''; await muat(); pesan = 'Login berhasil';
  });
}
```

`preventDefault` mencegah reload. Token disimpan di memori (bukan `localStorage`), profil diambil dari `/auth/me`, password dihapus dari state setelah login berhasil.

### c. Mencegah submit ganda

```ts
async function jalankan(action: () => Promise<void>) {
  if (busy) return;
  busy = true; pesan = '';
  try { await action(); }
  catch (error) {
    if (error instanceof ApiError && error.status === 401) logout();
    pesan = error instanceof Error ? error.message : 'Permintaan gagal';
  } finally { busy = false; }
}
```

`busy` mengunci selama operasi async, tombol dinonaktifkan, `catch` menampilkan pesan, dan `finally` selalu melepas `busy` sehingga tombol aktif lagi setelah kegagalan. Aturan kapasitas dan constraint database tetap dibutuhkan di server.

### d. Tambah dan ubah berbagi satu form

`editId` null memilih `POST /jadwal`; berisi angka memilih `PUT /jadwal/:id`. Fungsi `edit` menyalin nilai jadwal ke form; setelah simpan, form direset, halaman kembali ke 1, dan daftar dibaca ulang dari server.

### e. Hapus dengan dampak jelas

`hapus` memanggil `confirm('Hapus jadwal beserta seluruh pendaftarannya?')` karena cascade menghapus pendaftaran. `confirm` bukan proteksi server; endpoint tetap membutuhkan ADMIN.

### f. Guard UI vs guard API

Blok `{#if user?.role === 'ADMIN'}` hanya mengatur tombol yang terlihat. Keputusan izin sebenarnya ada pada `requireRole` di backend. Sesi: 401 pada request terlindungi memanggil `logout()`; logout lokal tidak mencabut token yang sudah diterbitkan (berlaku maksimal satu jam).

## 4. Perintah menjalankan

```bash
npm --prefix lampiran-kode-lengkap/web run dev
# Setelah mengubah kode:
npm --prefix lampiran-kode-lengkap/web run check
```

## 5. Hasil pengujian

> Isi "Hasil aktual" dan "Bukti" dari hasil menjalankan sendiri (DevTools → Network untuk method dan status).

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil 1 | Login `2026001/admin123`; buat, ubah, hapus satu jadwal | Form admin tampil; POST 201, PUT 200, DELETE 204 | _(isi)_ | _(screenshot Network)_ |
| Berhasil 2 | Login `2026002/mhs123` | Tombol Daftar tampil; form admin tidak tampil | _(isi)_ | _(screenshot)_ |
| Berhasil 3 | Refresh halaman setelah login | Sesi hilang, kembali ke form login | _(isi)_ | _(screenshot)_ |
| Gagal 1 | Password salah, lalu password benar | 401 `NIM atau password salah`; tombol aktif lagi; login berhasil dengan password benar | _(isi)_ | _(screenshot)_ |
| Gagal 2 | Sebagai mahasiswa, kirim `POST /jadwal` manual (curl) | 403 `Akses ditolak` | _(isi)_ | _(output curl)_ |

## 6. Jawaban latihan implementasi

1. **CRUD sebagai admin + Network.** Tambah → `POST /api/v1/jadwal` 201; ubah → `PUT /api/v1/jadwal/:id` 200; hapus → `DELETE /api/v1/jadwal/:id` 204. Setiap operasi diikuti `GET /jadwal?...` dan `GET /peserta/me` untuk memuat ulang. _(Cocokkan dengan DevTools Anda.)_
2. **Mahasiswa mengirim POST jadwal manual.** Token valid tetapi role MAHASISWA, sehingga `requireRole('ADMIN')` mengembalikan 403 meskipun tombolnya disembunyikan di UI.
3. **Password salah lalu benar.** Server mengembalikan 401; `ApiError` 401 memicu `logout()` dan menampilkan pesan, lalu `finally` mengembalikan `busy=false` sehingga tombol aktif dan login berikutnya dapat berhasil.

## 7. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** Dari field form (`bind:value` ke `nim`, `password`, `judul`, `kapasitas`); atribut `required/min/max` membantu di browser, sedangkan pemeriksaan sebenarnya oleh Zod di `backend/src/app.js`.

**2. Fungsi yang mengubah state, kapan respons tampil?** `login`, `simpan`, `hapus`, `daftarKelas`, `batal` memanggil API lalu `muat()` yang mengisi `daftar`/`milikSaya`; pesan sukses tampil setelah `await` selesai.

**3. Gagal sebelum/sesudah penyimpanan?** Pada `simpan`, bila `api(...)` gagal, exception membuat `jalankan` menampilkan pesan dan form tidak direset karena baris `judul = ''` tidak tercapai. Bila server sudah menyimpan tetapi `muat()` gagal sesudahnya, data sudah tersimpan namun tampilan lama masih terlihat dengan pesan galat; muat ulang untuk melihat data terbaru.

## 8. Kendala dan prasyarat

Belum dijalankan saat penulisan. Prasyarat: backend aktif di port 3000, seed sudah dijalankan, `WEB_ORIGIN` backend cocok dengan origin browser (`http://localhost:5173`).

## 9. Kesimpulan

Web Svelte memakai kontrak API yang sama dengan mobile: state reaktif, token di memori, kunci `busy`, dan error terpusat. UI hanya mengatur tampilan; izin tetap ditegakkan server.
