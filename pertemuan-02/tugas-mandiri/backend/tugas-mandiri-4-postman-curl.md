\# Tugas Mandiri 4 – Postman dan curl



\## Identitas

\- \*\*Nama:\*\* Romeo Djefzy Romadhoni

\- \*\*NIM:\*\* 2024520022

\- \*\*Program Studi:\*\* Informatika

\- \*\*Universitas:\*\* Universitas Madura (UNIRA)



\## 1. Tujuan

Memahami penggunaan Postman dan curl sebagai alat untuk mengirim HTTP request ke server serta melihat HTTP response yang diterima.



\## 2. Pengujian Menggunakan Postman



\### A. Pengujian GET



\- \*\*Method:\*\* GET

\- \*\*URL:\*\* `http://127.0.0.1:4000/get`

\- \*\*Tujuan:\*\* Mengirim permintaan untuk memperoleh informasi dari server.

\- \*\*Hasil:\*\* Server memberikan response yang berisi informasi request, seperti method dan URL.



\### B. Pengujian POST



\- \*\*Method:\*\* POST

\- \*\*URL:\*\* `http://127.0.0.1:4000/post`

\- \*\*Tujuan:\*\* Mengirim data dari client kepada server.

\- \*\*Body:\*\* JSON.

\- \*\*Contoh data:\*\*



```json

{

&#x20; "nama": "Umar",

&#x20; "kelas": "TI"

}

```



\- \*\*Hasil:\*\* Server menerima request POST dan memberikan response berisi informasi data yang dikirim.



\## 3. Pengujian Menggunakan curl



\### A. Perintah curl -i



Perintah:



```bash

curl -i http://127.0.0.1:4000/get

```



Fungsi: Menampilkan response HTTP secara lengkap, termasuk status code, response header, dan response body.



\### B. Pengujian status code 404



Perintah:



```bash

curl -i http://127.0.0.1:4000/status/404

```



Fungsi: Mengirim request ke endpoint status untuk melihat response dengan kode 404.



\### C. Perintah curl -s



Perintah:



```bash

curl -s "http://127.0.0.1:4000/get?nama=Umar\&kelas=TI"

```



Fungsi: Menampilkan response body tanpa menampilkan informasi tambahan dari curl, sehingga hasil lebih ringkas.



\## 4. Perbandingan Postman dan curl



Postman merupakan aplikasi dengan tampilan grafis yang memudahkan pengguna mengirim request HTTP, mengatur header, dan mengisi body. Sementara itu, curl merupakan alat berbasis perintah yang dijalankan melalui terminal. Postman lebih mudah digunakan untuk pengujian secara visual, sedangkan curl lebih praktis untuk pengujian melalui perintah dan otomatisasi. Keduanya dapat digunakan untuk menguji endpoint API dan memeriksa response dari server.



\## 5. Kesimpulan



Postman dan curl merupakan alat yang berguna dalam pengujian API. Postman memudahkan pengujian melalui tampilan grafis, sedangkan curl memungkinkan pengiriman request melalui terminal. Opsi `-i` digunakan untuk menampilkan header dan status HTTP, sementara opsi `-s` digunakan untuk menampilkan hasil secara lebih ringkas.

