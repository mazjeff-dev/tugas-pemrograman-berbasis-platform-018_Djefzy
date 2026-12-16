# Tugas Mandiri 2 — Responsive Utility Layout

## Identitas
- Nama: Djefzy Romadhoni
- NIM: 2024520022
- Perguruan Tinggi: Universitas Madura (UNIRA)

## Struktur Halaman
Halaman dibuat menggunakan Tailwind CSS melalui CDN dan terdiri dari navbar, hero, tiga kartu materi, serta footer.

## Kelas Utility dan Fungsinya

| Bagian | Kelas utama | Fungsi |
|---|---|---|
| Navbar | `flex`, `items-center`, `justify-between`, `gap-4` | Menyusun logo dan navigasi dalam satu baris |
| Hero | `bg-indigo-950`, `py-16`, `md:py-24`, `max-w-2xl` | Membuat area pengenalan dengan ukuran responsif |
| Judul | `text-3xl`, `sm:text-4xl`, `md:text-5xl` | Mengatur ukuran judul sesuai lebar layar |
| Kartu materi | `grid`, `grid-cols-1`, `md:grid-cols-3`, `gap-6` | Mengatur satu kolom pada layar kecil dan tiga kolom pada layar lebih lebar |
| Kartu | `rounded-2xl`, `border`, `bg-white`, `shadow-sm` | Memberikan bentuk, batas, warna, dan bayangan |
| Interaksi | `transition`, `hover:-translate-y-1`, `hover:shadow-lg` | Memberikan efek saat penunjuk diarahkan ke kartu |
| Footer | `border-t`, `text-center`, `py-7` | Membuat bagian penutup halaman |

## Pengalaman Pengerjaan
Bagian yang paling mudah adalah mengatur jarak dan susunan elemen menggunakan kelas utility seperti `p-6`, `gap-6`, dan `flex`. Bagian yang membutuhkan perhatian lebih adalah mengelola banyak kelas pada elemen yang sama agar kode tetap mudah dibaca.

## Pengujian Responsif
- Layar kecil: kartu materi ditampilkan satu kolom.
- Layar lebih lebar: kartu materi ditampilkan tiga kolom.
- Navbar, hero, dan footer diperiksa agar tidak menyebabkan gulir horizontal.

## Bukti Tampilan

Dokumentasi hasil pengujian responsif:

1. `bukti/5-layout-laptop.png` — tampilan halaman pada laptop.
2. `bukti/6-layout-360px.png` — tampilan halaman pada lebar layar 360 piksel.
