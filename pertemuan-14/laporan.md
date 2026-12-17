# Laporan Praktikum Pertemuan 14 — Integrasi & Pengujian Sistem

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Menguji alur lintas client serta membedakan kegagalan UI, jaringan, API, dan database. Hasil yang harus dapat diperagakan: demo HTTP selesai tanpa assertion error; uji database menunjukkan tepat satu peserta untuk kapasitas satu; login dan pendaftaran dari satu client terlihat melalui client lain setelah login dan refresh.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `scripts/demo.mjs` | Demo HTTP asli: status 200/401/403/400/201/409/204/404 |
| `backend/test/mysql.test.js` | Test MySQL: dua request berebut satu kursi, persistensi, cascade |
| `mobile/test/api_test.dart` | Test client Flutter dengan `MockClient` |

## 3. Potongan fungsi penting dan alasannya

### a. Demo HTTP dengan pembersihan

```js
let id;
try {
  const created = await call('/jadwal', 201, admin, 'POST', { judul: 'Demo integrasi sementara', kapasitas: 1 });
  id = created.data.id;
  await call(`/jadwal/${id}/peserta`, 201, mhs, 'POST');
  await call(`/jadwal/${id}/peserta`, 409, mhs, 'POST');
  await call(`/jadwal/${id}/peserta/me`, 204, mhs, 'DELETE');
} finally {
  if (id) await call(`/jadwal/${id}`, 204, admin, 'DELETE');
}
await call(`/jadwal/${id}`, 404);
```

`call` mencetak status aktual vs harapan dan `assert.equal` menghentikan skrip bila beda. `finally` memastikan jadwal sementara selalu dihapus. Skrip hanya untuk database latihan, bukan produksi.

### b. Test MySQL nyata

```js
const hasil = await Promise.allSettled(userIds.map(id => daftarPeserta(db, jadwal.id, id)));
assert.equal(hasil.filter(r => r.status === 'fulfilled').length, 1);
assert.equal(await db.peserta.count({ where: { jadwalId: jadwal.id } }), 1);
```

Dua pengguna berebut satu kursi: tepat satu berhasil, yang lain ditolak 409; `PrismaClient` kedua membaca hasil yang sama (persistensi); menghapus jadwal menghapus peserta (cascade). `finally` hanya membersihkan data test yang dibuat.

### c. Lapisan pengujian

Unit service (aturan tanpa DB), HTTP test (server nyata + dependency pengganti), MySQL test (isolasi dan persistensi sebenarnya), dan demo script (endpoint aplikasi yang berjalan). Test mock saja tidak membuktikan alur lintas client.

### d. Memisahkan gejala

Curl gagal → periksa API dan database dulu. Curl sukses tetapi browser gagal → periksa origin/CORS dan URL. Chrome sukses tetapi emulator gagal → periksa `10.0.2.2`, izin internet, dan konfigurasi cleartext debug.

## 4. Perintah menjalankan

```bash
# API dan database harus aktif.
node lampiran-kode-lengkap/scripts/demo.mjs
npm --prefix lampiran-kode-lengkap/backend test
npm --prefix lampiran-kode-lengkap/web run check
npm --prefix lampiran-kode-lengkap/web run build
cd lampiran-kode-lengkap/backend && RUN_DB_TESTS=1 npm test
# Dari folder mobile, terpisah:
flutter analyze && flutter test
```

Catatan environment untuk bukti (isi): versi Node ___, versi Flutter ___, commit ___.

## 5. Tabel kasus uji (minimal delapan kasus)

> Kolom "Hasil aktual", "Status", dan "Bukti" diisi setelah menjalankan. Test yang di-skip atau belum dijalankan ditulis apa adanya, bukan dianggap lulus.

| No | Kasus | Langkah | Hasil diharapkan | Hasil aktual | Status | Bukti |
|---|---|---|---|---|---|---|
| 1 | Health check | `GET /health` | 200 `{"status":"ok"}` | _(isi)_ | _(isi)_ | _(isi)_ |
| 2 | Login benar | Login `2026002/mhs123` | 200 + token | _(isi)_ | _(isi)_ | _(isi)_ |
| 3 | Login salah | Password salah | 401 | _(isi)_ | _(isi)_ | _(isi)_ |
| 4 | Akses admin oleh mahasiswa | `POST /jadwal` dengan token mahasiswa | 403 | _(isi)_ | _(isi)_ | _(isi)_ |
| 5 | Input salah | `POST /jadwal` kapasitas 0 | 400 | _(isi)_ | _(isi)_ | _(isi)_ |
| 6 | Daftar berhasil | Mahasiswa mendaftar kelas berkursi | 201 | _(isi)_ | _(isi)_ | _(isi)_ |
| 7 | Duplikat | Daftar dua kali | 409 `Sudah terdaftar` | _(isi)_ | _(isi)_ | _(isi)_ |
| 8 | Kelas penuh | Daftar ke jadwal 1002 | 409 `Kelas penuh` | _(isi)_ | _(isi)_ | _(isi)_ |
| 9 | Jadwal tidak ada | `GET /jadwal/999999` | 404 | _(isi)_ | _(isi)_ | _(isi)_ |
| 10 | API mati | Matikan backend, muat web/Flutter | Pesan galat jaringan, UI tetap bisa dipakai | _(isi)_ | _(isi)_ | _(isi)_ |
| 11 | Lintas client | Admin tambah kelas (web), mahasiswa daftar (Flutter), admin lihat jumlah (web) | Jumlah bertambah setelah refresh | _(isi)_ | _(isi)_ | _(isi)_ |
| 12 | Kursi terakhir | `RUN_DB_TESTS=1 npm test` | Tepat satu peserta untuk kapasitas satu | _(isi)_ | _(isi)_ | _(isi)_ |

## 6. Jawaban latihan implementasi

1. **Tabel kasus uji:** lihat bagian 5 (12 kasus termasuk kelas penuh dan API mati).
2. **Skenario kursi terakhir tanpa transaksi (di branch percobaan, jangan digabung).** Prediksi sebelum dijalankan: tanpa `Serializable` (pembacaan `count` dan `create` tidak terisolasi), kedua request dapat melihat satu kursi kosong sehingga kedua insert berhasil dan `count` menjadi 2, sehingga assertion "tepat satu berhasil" gagal. Prediksi ini belum dibuktikan; isi hasil percobaan Anda: _(isi)_.
3. **Perbaikan satu error yang ditemukan.** Isi: masalah → penyebab di kode → perbaikan → hasil uji ulang: _(isi setelah menemukan dan memperbaiki satu error)_.

## 7. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** Skrip memakai `API_URL` (default `http://localhost:3000/api/v1`) dan akun seed; setiap respons diperiksa `assert.equal(response.status, status)`.

**2. Fungsi yang mengubah data/state, kapan respons tampil?** `call(...)` mengirim request; mutasi sebenarnya terjadi di handler backend (mis. `daftarPeserta`), dan status dicetak setelah respons diterima.

**3. Gagal sebelum/sesudah penyimpanan?** Pada `demo.mjs`, jika assertion gagal di tengah alur, blok `finally` tetap menghapus jadwal sementara sehingga tidak ada sisa data. Jika pembersihan gagal, jadwal sementara dapat tertinggal dan perlu dihapus manual oleh admin.

## 8. Konsistensi lintas client dan keterbatasan

Tidak ada push realtime; perubahan dari client lain terlihat setelah muat ulang. Jelaskan batas ini agar tampilan yang belum refresh tidak dianggap data database yang salah.

## 9. Kendala dan prasyarat

Belum dijalankan saat penulisan. Prasyarat: API + MySQL aktif, migrasi dan seed, Flutter siap, database latihan terpisah dari produksi. Samarkan token/password pada bukti.

## 10. Kesimpulan

Pengujian berlapis (unit, HTTP, MySQL, demo) dan alur manual lintas client diperlukan untuk membedakan sumber kegagalan; hanya test MySQL dan demo nyata yang membuktikan perilaku sistem, bukan test mock saja.
