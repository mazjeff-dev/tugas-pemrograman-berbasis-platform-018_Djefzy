# Laporan Praktikum Pertemuan 11 — Fondasi Flutter & Model Data

**Nama:** Romeo Djefzy Romadhoni
**NIM:** 2024520022
**Mata kuliah:** Pemrograman Berbasis Platform

---

## 1. Tujuan

Menyiapkan proyek Flutter yang dapat dijalankan dan memetakan respons JSON ke model Dart. Hasil yang harus dapat diperagakan: aplikasi Flutter menampilkan daftar jadwal di Chrome (server Vite dimatikan agar port 5173 bebas). Paket menyertakan source, `pubspec`, dan test; scaffolding Android/web dibuat memakai SDK lokal.

## 2. Lokasi file yang dipelajari / diubah

| File | Peran |
|---|---|
| `mobile/pubspec.yaml` | SDK Dart ≥3.4, Flutter, paket `http ^1.2.2` |
| `mobile/lib/api.dart` | `ApiException`, model `Jadwal`, kelas `Api` |
| `mobile/android/`, `mobile/web/` | Dihasilkan `flutter create` (disalin dari folder sementara) |

## 3. Potongan fungsi penting dan alasannya

### a. Model bertipe

```dart
factory Jadwal.fromJson(Map<String, dynamic> json) => Jadwal(
  json['id'] as int, json['judul'] as String, json['kapasitas'] as int,
  (json['_count']?['peserta'] as int?) ?? 0,
);
```

`fromJson` memetakan `id`, `judul`, `kapasitas`, dan `_count.peserta` ke field Dart. Respons `/peserta/me` membawa objek `jadwal` tanpa `_count`, sehingga `jumlah` diberi fallback 0.

### b. Request dan timeout

```dart
final response = await (() async {
  final stream = await client.send(request);
  return http.Response.fromStream(stream);
})().timeout(const Duration(seconds: 10));
```

`Future` + `await` menunggu hasil tanpa memblokir UI; timeout membungkus pengiriman dan pembacaan stream. Token dipasang hanya bila tidak kosong; status ≥400 menjadi `ApiException`, 204 mengembalikan `null` tanpa parsing JSON.

### c. Alamat tergantung perangkat dan konfigurasi saat build

```dart
baseUrl = const String.fromEnvironment('API_URL', defaultValue: 'http://10.0.2.2:3000/api/v1')
```

Emulator Android memakai `10.0.2.2` untuk host, Chrome memakai `localhost`, dan HP fisik memakai IP LAN komputer. `--dart-define` dibaca saat compile; mengganti environment shell setelah build tidak mengubah nilainya. URL harus menyertakan `/api/v1` tanpa slash penutup.

### d. Scaffolding

`flutter create` dijalankan di folder sementara; hanya `android/` dan `web/` yang disalin agar `lib/` dan `pubspec` lampiran tidak tertimpa. HTTP lokal pada emulator membutuhkan permission INTERNET dan `usesCleartextTraffic` khusus debug; release memakai HTTPS. Flutter web membutuhkan konfigurasi CORS yang sama seperti web Svelte.

## 4. Perintah menjalankan

```bash
cd lampiran-kode-lengkap/mobile
flutter create --platforms=android,web --project-name praktikum_mobile /tmp/praktikum-mobile-shell
# Salin android/ dan web/ dari folder hasil ke direktori mobile ini
flutter pub get
flutter analyze
flutter test
flutter run -d chrome --web-port=5173 --dart-define=API_URL=http://localhost:3000/api/v1
```

## 5. Hasil pengujian

> Isi "Hasil aktual" dan "Bukti" dari hasil menjalankan sendiri.

| Kasus | Langkah / input | Hasil diharapkan | Hasil aktual | Bukti |
|---|---|---|---|---|
| Berhasil 1 | `flutter analyze` dan `flutter test` | Tanpa error; test lulus | _(isi)_ | _(output terminal)_ |
| Berhasil 2 | `flutter run -d chrome ...` dengan backend aktif | Daftar jadwal tampil | _(isi)_ | _(screenshot)_ |
| Gagal | Jalankan dengan `API_URL` port salah | Pesan "Gagal memuat: ..." dengan petunjuk muat ulang | _(isi)_ | _(screenshot)_ |

## 6. Jawaban latihan implementasi

1. **Memetakan JSON `GET /jadwal`.** Contoh bentuk satu item: `{"id":1001,"judul":"Dasar HTTP dan Routing","kapasitas":20,"_count":{"peserta":1}}` menjadi `Jadwal(1001, 'Dasar HTTP dan Routing', 20, 1)`. Angka tidak dibaca sebagai String karena JSON mengirim `id` dan `kapasitas` sebagai number; `jsonDecode` menghasilkan `int` sehingga cast `as int` berhasil, sedangkan `as String` akan melempar `TypeError`.
2. **`flutter devices`.** Pilih ID perangkat dari daftar. URL API: Chrome → `http://localhost:3000/api/v1`; emulator Android → `http://10.0.2.2:3000/api/v1`; HP fisik → `http://<IP-LAN-komputer>:3000/api/v1`. _(Catat ID perangkat Anda.)_
3. **`API_URL` port salah.** Request gagal (koneksi ditolak atau timeout 10 detik) dan `FutureBuilder` menampilkan "Gagal memuat: ...". Pulihkan URL lalu jalankan ulang dengan `--dart-define` yang benar karena nilainya ditentukan saat compile.

## 7. Jawaban pertanyaan penjelasan kode

**1. Input dari mana, diperiksa di mana?** URL dari `--dart-define` (`API_URL`), parameter pencarian dari UI; respons JSON diperiksa lewat cast tipe di `Jadwal.fromJson`, sedangkan validasi bisnis di backend.

**2. Fungsi yang mengubah data/state, kapan respons tampil?** `Api.request` mengirim HTTP; model dibuat setelah JSON diterima; UI menampilkan hasil setelah `Future` selesai.

**3. Gagal sebelum/sesudah penyimpanan?** Fungsi `jadwal()` hanya membaca. Jika `request` gagal (jaringan/timeout/status ≥400), exception diteruskan sebagai `ApiException` atau error koneksi ke UI; tidak ada data yang tersimpan. Untuk `daftar`, kegagalan sesudah server menyimpan harus diperiksa lewat `pendaftaranSaya()` sebelum mengulang.

## 8. Kendala dan prasyarat

Belum dijalankan saat penulisan. Prasyarat: Flutter stable (Dart ≥3.4), `flutter doctor` bersih, backend aktif di port 3000, server Vite dimatikan bila memakai port 5173, dan `flutter devices` menampilkan perangkat.

## 9. Kesimpulan

Fondasi Flutter siap: dependensi minimal (`http`), model bertipe, client API dengan timeout dan error terstruktur, serta konfigurasi URL yang ditentukan saat build.
