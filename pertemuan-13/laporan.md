# Laporan Praktikum Pertemuan 13 — Pendaftaran & State Mobile

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Menampilkan daftar asynchronous, mendaftar kelas, membatalkan pendaftaran, dan memperbarui tampilan setelah mutasi. Hasil yang harus dapat diperagakan: daftar dari backend tampil pada `FutureBuilder`; setelah login, tombol Daftar menambah kelas ke "Pendaftaran saya" dan Batal menghapusnya; bila kelas penuh tombol dinonaktifkan dan API tetap menolak request yang dipaksakan.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `mobile/lib/main.dart` | `FutureBuilder`, `daftar`, `batal`, `muat`, pencarian |
| `mobile/lib/api.dart` | `jadwal`, `pendaftaranSaya`, `daftar`, `batal` |

## 3. Potongan fungsi penting dan alasannya

### a. Future tidak dibuat di `build`

```dart
@override
void initState() { super.initState(); future = api.jadwal(''); }
```

Bila `api.jadwal` dipanggil langsung di `build`, setiap `setState` dapat mengirim request baru. `future` hanya diganti saat pengguna mencari atau data perlu diperbarui.

### b. Cabang `FutureBuilder`

```dart
if (snapshot.connectionState != ConnectionState.done) return const Center(child: CircularProgressIndicator());
if (snapshot.hasError) return Text('Gagal memuat: ${snapshot.error}. Tekan muat ulang.');
final items = snapshot.data ?? [];
if (items.isEmpty) return const Text('Belum ada jadwal');
```

Membedakan menunggu, gagal, dan berhasil-tanpa-hasil.

### c. Mutasi diteruskan ke server

```dart
Future<void> daftar(int id) => jalankan(() async {
  await api.daftar(id); await muat();
  if (mounted) setState(() { pesan = 'Pendaftaran berhasil'; });
});
```

`daftar` mengirim POST dan `batal` mengirim DELETE; `muat` lalu mengambil `pendaftaranSaya()` dan mengganti `future` jadwal. Jumlah peserta berasal dari server, bukan ditambah/dikurangi secara optimistis di client.

### d. ID yang benar

`pendaftaranSaya()` memetakan `item['jadwal']` menjadi `Jadwal`, sehingga tombol Batal memakai ID jadwal (bukan ID baris `Peserta`) sesuai route `DELETE /jadwal/:id/peserta/me`. Salah memilih ID dapat menyebabkan 404 atau membatalkan jadwal lain.

### e. Perlindungan interaksi

`busy` mencegah klik ganda; `milikSaya.any((p) => p.id == item.id)` menonaktifkan Daftar untuk jadwal yang sudah diambil; kelas penuh dinonaktifkan dari `jumlah >= kapasitas` terakhir yang diketahui. Server tetap memeriksa kapasitas.

### f. Pencarian dan batas

`Uri.encodeQueryComponent` menjaga teks pencarian sebagai satu parameter; client mengambil maksimal 100 hasil (`limit=100`). Contoh memakai `Column` di dalam `ListView`; untuk ratusan item gunakan list lazy dengan pagination. Fitur mobile: login, pencarian, daftar, batal, logout; CRUD admin ada di web.

## 4. Perintah menjalankan

```bash
cd lampiran-kode-lengkap/mobile
flutter analyze
flutter test
flutter run -d chrome --web-port=5173 --dart-define=API_URL=http://localhost:3000/api/v1
```

## 5. Hasil pengujian

> Isi "Hasil aktual" dan "Bukti" dari hasil menjalankan sendiri.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil 1 | Login lalu tekan Daftar pada kelas yang masih ada kursi | Pesan "Pendaftaran berhasil"; kelas muncul di "Pendaftaran saya"; jumlah peserta bertambah | _(isi)_ | _(screenshot)_ |
| Berhasil 2 | Tekan Batal pada pendaftaran | Pesan "Pendaftaran dibatalkan"; kelas hilang dari daftar saya | _(isi)_ | _(screenshot)_ |
| Berhasil 3 | Daftar dari Flutter, muat ulang Svelte | Jumlah peserta dan pendaftaran sama | _(isi)_ | _(screenshot kedua client)_ |
| Gagal 1 | Kelas penuh (mis. jadwal 1002) | Tombol Daftar nonaktif; bila dipaksa lewat curl → 409 `Kelas penuh` | _(isi)_ | _(screenshot / curl)_ |
| Gagal 2 | Matikan backend lalu tekan Cari / muat ulang | "Gagal memuat: ... Tekan muat ulang." | _(isi)_ | _(screenshot)_ |

## 6. Jawaban latihan implementasi

1. **Daftar dari Flutter, muat ulang Svelte.** Keduanya memakai backend dan database yang sama, jadi jumlah peserta dan pendaftaran identik setelah Svelte memuat ulang.
2. **Batalkan dari Svelte, muat ulang Flutter.** Tidak ada push realtime, jadi Flutter masih menampilkan data lama sampai `muat`/refresh selesai; data lama itu tidak boleh dianggap data terbaru.
3. **Pagination mobile (rancangan, belum diuji).** Gunakan state `page`, `total`, `limit` yang diambil dari `meta` respons `GET /jadwal?page=&limit=&q=`; `Api.jadwal` dimodifikasi agar menerima `page` dan mengembalikan data beserta `meta`. Tombol Sebelumnya/Berikutnya mengubah `page` lalu mengganti `future`. Saat kata pencarian berubah, `page` direset ke 1 (seperti `page = 1` pada web) agar pengguna tidak berada di halaman yang tidak ada pada hasil baru. _(Bila Anda mengimplementasikannya, tempel potongan kode dan hasil uji di sini.)_

## 7. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** ID jadwal dari item yang ditekan dan token dari `Api.token`; diperiksa server (`idSchema`, `requireAuth`, `daftarPeserta`).

**2. Fungsi yang mengubah data/state, kapan respons tampil?** `Api.daftar`/`Api.batal` mengubah data di server; `muat()` memperbarui state (`milikSaya`, `future`); pesan tampil setelah `await` selesai dan `mounted` bernilai true.

**3. Gagal sebelum/sesudah penyimpanan?** Pada `daftar`, jika `api.daftar` gagal (409/401/jaringan), exception ditangani `jalankan`, pesan ditampilkan, dan tidak ada pendaftaran baru. Jika `api.daftar` sukses tetapi `muat()` gagal, pendaftaran sudah tersimpan di server tetapi tampilan belum mutakhir; muat ulang sebelum mengulang agar tidak memicu 409 duplikat.

## 8. Kendala dan prasyarat

Belum dijalankan saat penulisan. Prasyarat: backend aktif dengan seed, scaffolding Flutter siap, akun `2026002/mhs123`.

## 9. Kesimpulan

State mobile mengikuti server (bukan optimistis): mutasi dikirim ke API, lalu data dibaca ulang, dengan `busy` dan pemeriksaan `mounted` menjaga interaksi dan lifecycle tetap aman.
