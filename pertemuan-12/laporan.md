# Laporan Praktikum Pertemuan 12 — Login & HTTP Flutter

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Mengirim login dari Flutter, menyimpan token di memori, dan meneruskan token pada request terlindungi. Hasil yang harus dapat diperagakan: login `2026002/mhs123` menampilkan nama Citra dan pendaftaran miliknya; password salah menampilkan pesan API; test mock memeriksa body login, header Bearer, pembersihan token pada 401, dan respons 204.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `mobile/lib/api.dart` | `Api.login`, `request`, `ApiException`, `Jadwal` |
| `mobile/lib/main.dart` | Form login, `jalankan`, `login`, `muat`, `dispose` |
| `mobile/test/api_test.dart` | Tiga test dengan `MockClient` |

## 3. Potongan fungsi penting dan alasannya

### a. Form dan validator

```dart
TextFormField(controller: nim, ... validator: (value) =>
  RegExp(r'^\d{7,20}$').hasMatch(value ?? '') ? null : 'NIM 7–20 digit'),
TextFormField(controller: password, obscureText: true, ... validator: (value) =>
  (value?.length ?? 0) >= 6 ? null : 'Minimal 6 karakter'),
```

`TextEditingController` membaca nilai, `GlobalKey<FormState>` menjalankan validator sebelum login. `obscureText` hanya menyamarkan tampilan; transport HTTPS tetap diperlukan untuk melindungi jaringan.

### b. Login dan token

```dart
Future<String> login(String nim, String password) async {
  final data = await request('POST', '/auth/login', {'nim': nim, 'password': password});
  token = data['token'] as String;
  return data['user']['nama'] as String;
}
```

Body di-`jsonEncode` dengan `Content-Type: application/json`; token tersimpan di memori dan dipasang sebagai `Authorization: Bearer` pada request berikutnya.

### c. Error dan sesi

Status ≥400 menjadi `ApiException(status, message)`; pada 401 token dibersihkan, dan UI menghapus `nama` serta `milikSaya`. 403 adalah kegagalan izin dan tidak menghapus sesi.

### d. Keamanan state widget dan cleanup

```dart
Future<void> jalankan(Future<void> Function() action) async {
  if (busy) return;
  setState(() { busy = true; pesan = ''; });
  try { await action(); }
  catch (error) { if (!mounted) return; setState(() { pesan = error.toString(); ... }); }
  finally { if (mounted) setState(() { busy = false; }); }
}
```

`mounted` diperiksa sebelum `setState` setelah `await` karena pengguna dapat meninggalkan halaman saat jaringan berjalan. `dispose` membersihkan tiga controller dan client HTTP. Token hanya di memori sehingga hilang saat aplikasi dimulai ulang (tanpa refresh token).

### e. Satu client bersama dan timeout

`Api` menerima `http.Client` agar bisa diuji dengan `MockClient`, dan satu client dipakai selama halaman hidup. Timeout 10 detik menutup pengiriman sekaligus pembacaan respons; timeout Future tidak menjamin pembatalan di server, jadi mutasi jangan diulang otomatis tanpa memeriksa hasil.

### f. Test mock

`MockClient` mengembalikan JSON terkontrol tanpa server: test memastikan `nim` terkirim, token hasil login dipakai pada request berikutnya, 401 membersihkan token, dan 204 tidak diparse sebagai JSON. Ini berbeda dari test integrasi yang membutuhkan MySQL dan API aktif.

## 4. Perintah menjalankan

```bash
cd lampiran-kode-lengkap/mobile
flutter pub get
flutter test
flutter run -d chrome --web-port=5173 --dart-define=API_URL=http://localhost:3000/api/v1
```

## 5. Hasil pengujian

> Isi "Hasil aktual" dan "Bukti" dari hasil menjalankan sendiri.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil 1 | `flutter test` | Tiga test lulus | _(isi)_ | _(output terminal)_ |
| Berhasil 2 | Login `2026002` / `mhs123` | "Selamat datang, Citra" dan pendaftaran milik Citra tampil | _(isi)_ | _(screenshot)_ |
| Gagal 1 | NIM kurang dari 7 digit | Validasi lokal menahan request: "NIM 7–20 digit" | _(isi)_ | _(screenshot)_ |
| Gagal 2 | Password salah tetapi panjang valid (≥6) | 401, pesan API `NIM atau password salah` | _(isi)_ | _(screenshot)_ |
| Gagal 3 | Login lalu matikan backend sebelum memuat pendaftaran | Pesan galat; UI dapat menerima input lagi (`busy=false`) | _(isi)_ | _(screenshot)_ |

## 6. Jawaban latihan implementasi

1. **NIM < 7 digit vs password salah valid.** NIM pendek ditolak validator lokal tanpa request. Password salah dengan panjang valid lolos validator, dikirim, dan server menjawab 401 dengan pesan API.
2. **Backend dimatikan setelah login.** `api.pendaftaranSaya()` gagal, `catch` pada `jalankan` menampilkan pesan, dan `finally` mengembalikan `busy=false` sehingga tombol dan input aktif kembali.
3. **Flutter vs Svelte.** Keduanya memakai kontrak yang sama: `POST /api/v1/auth/login` dengan body JSON `{nim, password}`; request terlindungi memakai `Authorization: Bearer <token>`; `GET /api/v1/peserta/me`; status 401 membersihkan sesi lokal. _(Verifikasi dengan DevTools/log server.)_

## 7. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** Dari `TextFormField` (NIM dan password), diperiksa validator di `main.dart` dan kemudian oleh Zod di backend (`akunSchema`).

**2. Fungsi yang mengubah state, kapan respons tampil?** `login()` memanggil `api.login`, lalu `setState` mengisi `nama` dan `pesan`, kemudian `muat()` mengisi `milikSaya`; UI diperbarui setelah semua `await` selesai.

**3. Gagal sebelum/sesudah penyimpanan?** Pada `login`, kegagalan validasi atau 401 terjadi sebelum token tersimpan (tidak ada sesi terbentuk). Jika `api.login` berhasil (token tersimpan) tetapi `muat()` gagal, pengguna sudah login dan hanya daftar pendaftaran yang gagal dimuat; pesan galat ditampilkan dan dapat dimuat ulang.

## 8. Kendala dan prasyarat

Belum dijalankan saat penulisan. Prasyarat: Flutter stable, backend aktif di port 3000, seed sudah dijalankan, scaffolding platform sudah disalin bila menjalankan di Chrome/Android.

## 9. Kesimpulan

Client Flutter memakai satu `Api` yang dapat diuji dengan `MockClient`, validasi lokal, token di memori, penanganan 401, serta pengamanan lifecycle (`mounted`, `dispose`).
