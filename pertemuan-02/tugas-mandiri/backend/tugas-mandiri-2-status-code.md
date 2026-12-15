\# Tugas Mandiri 2 – HTTP Status Code



\## Identitas

\- \*\*Nama:\*\* Romeo Djefzy Romadhoni

\- \*\*NIM:\*\* 2024520022

\- \*\*Program Studi:\*\* Informatika

\- \*\*Universitas:\*\* Universitas Madura (UNIRA)



\## 1. Tujuan

Memahami fungsi HTTP Status Code sebagai kode respons dari server untuk menunjukkan hasil pemrosesan permintaan yang dikirim oleh client.



\## 2. Daftar HTTP Status Code



| Status Code | Nama | Arti |

|---|---|---|

| 200 | OK | Permintaan berhasil diproses oleh server. |

| 201 | Created | Permintaan berhasil dan menghasilkan sumber daya baru. |

| 400 | Bad Request | Permintaan tidak valid atau tidak dapat dipahami server. |

| 401 | Unauthorized | Permintaan membutuhkan autentikasi yang valid. |

| 403 | Forbidden | Server memahami permintaan, tetapi menolak memberikan akses. |

| 404 | Not Found | Sumber daya atau alamat yang diminta tidak ditemukan. |

| 500 | Internal Server Error | Terjadi kesalahan internal pada server. |



\## 3. Contoh Penggunaan



| Status Code | Contoh Penggunaan |

|---|---|

| 200 | Mengambil daftar jadwal yang berhasil ditampilkan. |

| 201 | Menambahkan data jadwal baru. |

| 400 | Mengirim data dengan format yang salah. |

| 401 | Mengakses halaman yang membutuhkan login tanpa autentikasi. |

| 403 | Pengguna biasa mencoba mengakses halaman administrator. |

| 404 | Mengakses data atau alamat API yang tidak tersedia. |

| 500 | Server mengalami kesalahan ketika memproses permintaan. |



\## 4. Pembahasan



\### A. Apa perbedaan status code 400 dan 404?



Status code 400 menunjukkan bahwa permintaan dari client tidak valid atau memiliki format yang salah. Sementara itu, status code 404 menunjukkan bahwa sumber daya atau alamat yang diminta tidak ditemukan oleh server.



\### B. Apa perbedaan status code 401 dan 403?



Status code 401 berkaitan dengan autentikasi, yaitu client belum memberikan identitas atau kredensial yang valid. Status code 403 menunjukkan bahwa client sudah dikenali atau diautentikasi, tetapi tidak memiliki izin untuk mengakses sumber daya tertentu.



\### C. Mengapa status code 500 disebut kesalahan dari sisi server?



Karena status code 500 menunjukkan bahwa server mengalami kondisi yang tidak terduga sehingga tidak dapat menyelesaikan permintaan. Penyebabnya dapat berupa kesalahan program, konfigurasi, atau gangguan pada proses server.



\### D. Apakah semua status code error berarti server rusak?



Tidak. Status code error tidak selalu berarti server rusak. Kode 400, 401, 403, dan 404 umumnya berkaitan dengan permintaan atau hak akses client. Sementara itu, kode 500 menunjukkan adanya masalah ketika server memproses permintaan.



\## 5. Kesimpulan



HTTP Status Code membantu client memahami hasil pemrosesan permintaan oleh server. Setiap kode memiliki arti dan fungsi yang berbeda. Dengan memahami status code, pengembang dapat mengetahui apakah permintaan berhasil, ditolak karena masalah autentikasi atau izin, tidak ditemukan, maupun mengalami kesalahan pada server.

