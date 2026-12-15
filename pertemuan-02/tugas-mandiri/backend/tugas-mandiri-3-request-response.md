\# Tugas Mandiri 3 – Request dan Response



\## Identitas

\- \*\*Nama:\*\* Romeo Djefzy Romadhoni

\- \*\*NIM:\*\* 2024520022

\- \*\*Program Studi:\*\* Informatika

\- \*\*Universitas:\*\* Universitas Madura (UNIRA)



\## 1. Pengertian Request dan Response



\*\*Request\*\* adalah permintaan yang dikirimkan oleh client kepada server untuk memperoleh atau mengolah suatu informasi.



\*\*Response\*\* adalah jawaban yang dikirimkan oleh server kepada client setelah menerima dan memproses request.



Dalam komunikasi HTTP, request dan response merupakan bagian utama yang memungkinkan aplikasi client berkomunikasi dengan server.



\## 2. Pengujian Endpoint



\### A. Endpoint GET



\- \*\*URL:\*\* `http://127.0.0.1:4000/get`

\- \*\*Method:\*\* GET

\- \*\*Tujuan:\*\* Mengirim permintaan kepada server tanpa menyertakan parameter tambahan.

\- \*\*Data yang dikirim:\*\* Tidak ada.

\- \*\*Hasil yang diharapkan:\*\* Server memberikan informasi mengenai request yang diterima, seperti method, URL, dan data yang tersedia.



\### B. Endpoint GET dengan Query Parameter



\- \*\*URL:\*\* `http://127.0.0.1:4000/get?nama=Umar\&kelas=TI`

\- \*\*Method:\*\* GET

\- \*\*Tujuan:\*\* Mengirim permintaan dengan parameter nama dan kelas.

\- \*\*Data yang dikirim:\*\*

&#x20; - nama = Umar

&#x20; - kelas = TI

\- \*\*Hasil yang diharapkan:\*\* Server menerima dan menampilkan parameter nama dan kelas pada bagian query.



\### C. Endpoint Headers



\- \*\*URL:\*\* `http://127.0.0.1:4000/headers`

\- \*\*Method:\*\* GET

\- \*\*Tujuan:\*\* Menampilkan informasi header HTTP yang dikirimkan oleh client.

\- \*\*Data yang dikirim:\*\* Header dari request HTTP.

\- \*\*Hasil yang diharapkan:\*\* Server menampilkan informasi header, seperti Host, User-Agent, Accept, dan jenis konten jika tersedia.



\## 3. Pembahasan



\### A. Apa yang dimaksud dengan request dan response?



Request adalah pesan permintaan dari client kepada server. Response adalah pesan balasan dari server kepada client yang berisi status dan data hasil pemrosesan permintaan.



\### B. Apa fungsi query parameter?



Query parameter digunakan untuk mengirimkan informasi tambahan melalui URL. Parameter ini biasanya digunakan untuk melakukan pencarian, penyaringan, atau menentukan data yang ingin ditampilkan.



Contoh:



`http://127.0.0.1:4000/get?nama=Umar\&kelas=TI`



Pada URL tersebut, `nama` memiliki nilai `Umar` dan `kelas` memiliki nilai `TI`.



\### C. Apa fungsi HTTP header?



HTTP header digunakan untuk menyampaikan informasi tambahan dalam komunikasi antara client dan server. Contohnya adalah jenis konten, informasi browser, format data yang diterima, dan informasi autentikasi.



\### D. Apa perbedaan query parameter dan request body?



Query parameter dikirim melalui URL setelah tanda tanya (`?`), sedangkan request body dikirim melalui bagian isi pesan HTTP. Query parameter sering digunakan untuk pencarian atau penyaringan data, sedangkan request body biasanya digunakan untuk mengirim data yang akan dibuat atau diperbarui.



\## 4. Kesimpulan



Request dan response merupakan dasar komunikasi antara client dan server menggunakan HTTP. Query parameter berfungsi mengirimkan informasi tambahan melalui URL, sedangkan HTTP header memberikan informasi pendukung dalam komunikasi. Request body digunakan untuk mengirimkan data melalui isi pesan HTTP. Pemahaman terhadap ketiga bagian tersebut penting dalam pengembangan aplikasi berbasis API.

