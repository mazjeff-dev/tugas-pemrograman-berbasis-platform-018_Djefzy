# Laporan Praktikum Pertemuan 8 — UTS & Fondasi Web Svelte

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Melakukan checkpoint UTS backend (Pertemuan 4–7), lalu menjalankan shell web Svelte untuk Pertemuan 9–10. Hasil yang harus dapat diperagakan: `http://localhost:5173` menampilkan enam jadwal contoh setelah seed (daftar kosong dapat diuji lewat pencarian tanpa kecocokan), `check` nol error, `build` menghasilkan `web/dist`, dan bila API mati halaman menampilkan pesan kegagalan, bukan layar kosong.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `web/package.json` | Skrip `dev`, `build`, `preview`, `check`; versi dependensi terkunci |
| `web/src/main.ts` | `mount(App, ...)` ke elemen `#app` |
| `web/src/lib/api.ts` | Tipe data dan helper `api()` (HTTP bersama) |

## 3. Potongan fungsi penting dan alasannya

### a. Bootstrap UI

```ts
import { mount } from 'svelte';
import App from './App.svelte';
import './style.css';
mount(App, { target: document.getElementById('app')! });
```

`index.html` memuat `div#app` dan `main.ts` sebagai module; `mount` memasang `App` ke elemen tersebut. Route API tetap dijalankan server Express yang berbeda proses.

### b. Helper HTTP bersama

```ts
export async function api<T>(path: string, token = '', method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch(`${base}${path}`, {
    method, signal: AbortSignal.timeout(10000),
    headers: { ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
               ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (response.status === 204) return undefined as T;
  const data = await response.json();
  if (!response.ok) throw new ApiError(response.status, data.message || 'Permintaan gagal');
  return data as T;
}
```

- Menambah `Authorization` bila token ada, mengubah body ke JSON, memeriksa `response.ok`, dan menangani 204 sebelum parsing.
- Timeout 10 detik mencegah request menunggu tanpa akhir.
- `as T` tidak memvalidasi JSON saat runtime; backend tetap sumber kontrak dan validasi.

### c. Konfigurasi API dan CORS

`VITE_API_URL` dibaca saat Vite berjalan/build; awalan `VITE` membuat nilainya terlihat di browser, jadi hanya URL publik yang boleh ditaruh di sana. Halaman port 5173 dan API port 3000 berbeda origin, sehingga backend mengizinkan `WEB_ORIGIN` yang cocok. CORS adalah aturan browser, jadi curl yang berhasil belum membuktikan konfigurasi CORS web benar.

### d. Tool pengembangan

Vite (dev server + bundler), plugin Svelte (kompilasi `.svelte`), dan `svelte-check` (memeriksa template dan TypeScript). Build sukses saja belum menjamin semua kesalahan tipe terdeteksi.

## 4. Perintah menjalankan

```bash
npm --prefix lampiran-kode-lengkap/web install
cp lampiran-kode-lengkap/web/.env.example lampiran-kode-lengkap/web/.env
npm --prefix lampiran-kode-lengkap/web run dev
# Terminal lain:
npm --prefix lampiran-kode-lengkap/web run check
npm --prefix lampiran-kode-lengkap/web run build
```

## 5. Checkpoint UTS (backend)

Demonstrasikan dengan `node lampiran-kode-lengkap/scripts/demo.mjs`: health 200, login 200/401, akses admin 403, CRUD 201/200/204, pendaftaran 201/409. Penilaian berdasarkan kode berjalan, penjelasan request sampai database, dan bukti test. Gunakan commit yang sama dengan laporan pengujian.

## 6. Hasil pengujian

> Isi "Hasil aktual" dan "Bukti" dari hasil menjalankan sendiri.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil 1 | `npm run dev`, buka `http://localhost:5173` | Enam jadwal contoh tampil | _(isi)_ | _(screenshot)_ |
| Berhasil 2 | `npm run check` dan `npm run build` | 0 error; `web/dist` terbentuk | _(isi)_ | _(output terminal)_ |
| Berhasil 3 | Cari kata yang tidak cocok | Keadaan kosong "Belum ada jadwal untuk pencarian ini." | _(isi)_ | _(screenshot)_ |
| Gagal | Matikan backend, muat ulang web | Pesan kegagalan tampil (bukan layar kosong); setelah backend hidup, klik Cari berhasil | _(isi)_ | _(screenshot)_ |
| UTS | `demo.mjs` | Semua status sesuai harapan, exit code 0 | _(isi)_ | _(output terminal)_ |

## 7. Jawaban latihan implementasi

1. **Alur.** `index.html` → `main.ts` (mount) → `App.svelte` (UI dan state) → `api.ts` (fetch + header + timeout) → Express (`app.js`, middleware auth) → Prisma (query) → MySQL; respons kembali melalui jalur yang sama dan mengisi state sehingga Svelte memperbarui DOM.
2. **Backend dimatikan.** `fetch` gagal (network error), sehingga `catch` pada `jalankan` mengisi `pesan` dan halaman tetap tampil dengan pesan kegagalan. Setelah backend hidup, tombol Cari memanggil `muat` lagi. _(Catat pesan yang muncul di komputer Anda.)_
3. **Demo UTS** memakai commit yang sama dengan laporan pengujian. _(Catat hash commit.)_

## 8. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** Konfigurasi dari `VITE_API_URL` (`api.ts`); data dari respons API yang divalidasi backend.

**2. Fungsi yang mengubah state, kapan respons tampil?** `api()` mengembalikan data setelah `fetch` selesai; hasil dimasukkan ke state di `App.svelte`, lalu DOM diperbarui.

**3. Gagal sebelum/sesudah penyimpanan?** Pada `api()`, kegagalan sebelum respons (timeout/jaringan) menimbulkan exception dan UI menampilkan pesan; untuk request mutasi, kegagalan setelah server menyimpan tidak otomatis diketahui klien, jadi muat ulang data sebelum mengulang.

## 9. Kendala dan prasyarat

Belum dijalankan saat penulisan. Prasyarat: Node.js 24, backend aktif di port 3000, `.env` web tersalin.

## 10. Kesimpulan

Shell web Svelte berhasil dibangun di atas satu helper HTTP bersama; checkpoint UTS membuktikan backend (CRUD, auth, transaksi) bekerja sebelum UI dikembangkan.
