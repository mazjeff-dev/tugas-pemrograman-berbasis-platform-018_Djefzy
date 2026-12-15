\# Tugas Pendahuluan — Pertemuan 02

\## Analisis REST API, Resource, dan HTTP Method



\*\*Nama:\*\* Romeo Djefzy Romadhoni  

\*\*NIM:\*\* 2024520022  

\*\*Program Studi:\*\* Informatika  

\*\*Universitas:\*\* Universitas Madura (UNIRA)



\## 1. Perbandingan Endpoint `/posts/1` dan `/users/1`



Endpoint `/posts/1` dan `/users/1` merupakan endpoint yang digunakan untuk mengambil satu data berdasarkan ID melalui metode HTTP GET. Keduanya memiliki fungsi berbeda karena mewakili jenis resource yang berbeda.



\### A. Endpoint `/posts/1`



URL:

`https://jsonplaceholder.typicode.com/posts/1`



Endpoint ini digunakan untuk mengambil satu data postingan dengan ID 1.



Contoh respons:



```json

{

&#x20; "userId": 1,

&#x20; "id": 1,

&#x20; "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",

&#x20; "body": "quia et suscipit\\nsuscipit recusandae consequuntur expedita et cum\\nreprehenderit molestiae ut ut quas totam\\nnostrum rerum est autem sunt rem eveniet architecto"

}

```



Penjelasan field:

\- `userId`: ID pengguna yang memiliki atau membuat postingan.

\- `id`: ID unik dari postingan.

\- `title`: Judul postingan.

\- `body`: Isi atau konten postingan.



\### B. Endpoint `/users/1`



URL:

`https://jsonplaceholder.typicode.com/users/1`



Endpoint ini digunakan untuk mengambil informasi pengguna dengan ID 1.



Field yang dikembalikan antara lain:

\- `id`: ID unik pengguna.

\- `name`: Nama lengkap pengguna.

\- `username`: Nama pengguna.

\- `email`: Alamat email.

\- `address`: Informasi alamat pengguna, seperti jalan, kota, dan kode pos.

\- `phone`: Nomor telepon pengguna.

\- `website`: Alamat situs web pengguna.

\- `company`: Informasi perusahaan pengguna.



\### C. Perbandingan



| Aspek | `/posts/1` | `/users/1` |

|---|---|---|

| Resource | Postingan | Pengguna |

| Tujuan | Mengambil satu postingan | Mengambil satu profil pengguna |

| Identitas | ID postingan | ID pengguna |

| Field utama | userId, id, title, body | id, name, username, email |

| Hubungan | Dimiliki oleh pengguna | Dapat memiliki banyak postingan |

| Metode | GET | GET |



\*\*Kesimpulan:\*\* `/posts/1` berfokus pada data postingan, sedangkan `/users/1` berfokus pada informasi pengguna. Keduanya saling berhubungan melalui field `userId` pada resource posts yang merujuk pada field `id` pada resource users.



\## 2. Analisis Struktur Data `/posts` dan `/users`



Struktur data `/posts` dan `/users` mempunyai hubungan karena setiap postingan dibuat atau dimiliki oleh seorang pengguna.



\### A. Struktur Data Posts



| Field | Tipe Data | Keterangan |

|---|---|---|

| id | Integer | Identitas unik postingan |

| userId | Integer | Identitas pengguna pemilik postingan |

| title | String | Judul postingan |

| body | String | Isi postingan |



\### B. Struktur Data Users



| Field | Tipe Data | Keterangan |

|---|---|---|

| id | Integer | Identitas unik pengguna |

| name | String | Nama lengkap pengguna |

| username | String | Nama akun pengguna |

| email | String | Alamat email |

| address | Object | Informasi alamat |

| phone | String | Nomor telepon |

| website | String | Situs web |

| company | Object | Informasi perusahaan |



\### C. Diagram Relasi



```text

+--------------------+

|       USERS        |

+--------------------+

| PK id              |

| name               |

| username           |

| email              |

| address            |

| phone              |

| website            |

| company            |

+--------------------+

&#x20;         |

&#x20;         | 1

&#x20;         |

&#x20;         | memiliki

&#x20;         |

&#x20;         | N

+--------------------+

|       POSTS        |

+--------------------+

| PK id              |

| FK userId          |

| title              |

| body               |

+--------------------+

```



Keterangan:

\- PK (Primary Key) adalah field yang menjadi identitas unik suatu data.

\- FK (Foreign Key) adalah field yang merujuk pada identitas data di resource lain.

\- `users.id` menjadi identitas pengguna.

\- `posts.userId` menghubungkan postingan dengan pengguna pemiliknya.

\- Hubungan keduanya adalah one-to-many (satu ke banyak), yaitu satu pengguna dapat memiliki banyak postingan, sedangkan satu postingan merujuk kepada satu pengguna.



\## 3. Analisis URL, HTTP Method, dan Data pada Endpoint `/posts`



Endpoint `/posts` digunakan untuk mengambil seluruh data postingan yang tersedia pada API.



URL:

`https://jsonplaceholder.typicode.com/posts`



Analisis permintaan:



| Komponen | Keterangan |

|---|---|

| Protokol | HTTPS |

| Host | jsonplaceholder.typicode.com |

| Path | /posts |

| HTTP Method | GET |

| Resource | Posts |

| Parameter | Tidak menggunakan parameter tambahan |

| Format respons | JSON |

| Status code berhasil | 200 OK |



Respons yang diberikan berupa array atau kumpulan objek postingan.



Contoh data respons:



```json

\[

&#x20; {

&#x20;   "userId": 1,

&#x20;   "id": 1,

&#x20;   "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",

&#x20;   "body": "quia et suscipit..."

&#x20; },

&#x20; {

&#x20;   "userId": 1,

&#x20;   "id": 2,

&#x20;   "title": "qui est esse",

&#x20;   "body": "est rerum tempore vitae..."

&#x20; }

]

```



Penjelasan:

1\. Metode GET digunakan untuk mengambil atau membaca data.

2\. Endpoint `/posts` mengembalikan kumpulan data postingan.

3\. Data respons menggunakan format JSON.

4\. Setiap objek postingan memiliki informasi ID pengguna, ID postingan, judul, dan isi.

5\. Jika permintaan berhasil, server mengembalikan status HTTP 200 OK.



\*\*Kesimpulan:\*\* endpoint `/posts` digunakan untuk mengambil seluruh kumpulan postingan tanpa mengubah data yang tersimpan.



\## 4. Perbedaan Endpoint `/posts/1` dan `/posts?userId=1`



Kedua endpoint tersebut sama-sama menggunakan metode GET, tetapi memiliki fungsi yang berbeda.



\### A. `/posts/1`



URL:

`https://jsonplaceholder.typicode.com/posts/1`



Fungsi:

Mengambil satu postingan berdasarkan ID postingan, yaitu postingan dengan ID 1.



Hasil respons berupa satu objek JSON.



\### B. `/posts?userId=1`



URL:

`https://jsonplaceholder.typicode.com/posts?userId=1`



Fungsi:

Mengambil kumpulan postingan yang memiliki `userId` bernilai 1.



Hasil respons berupa array atau kumpulan objek JSON yang dimiliki pengguna dengan ID 1.



\### C. Perbandingan



| Aspek | `/posts/1` | `/posts?userId=1` |

|---|---|---|

| Jenis parameter | Path parameter | Query parameter |

| Parameter | ID postingan | ID pengguna |

| Fungsi | Mengambil satu postingan | Memfilter postingan berdasarkan pengguna |

| Hasil | Satu objek JSON | Array objek JSON |

| Contoh | Postingan dengan ID 1 | Semua postingan milik pengguna 1 |



\*\*Kesimpulan:\*\* `/posts/1` menggunakan path parameter untuk menentukan satu data berdasarkan ID postingan, sedangkan `/posts?userId=1` menggunakan query parameter untuk menyaring kumpulan data berdasarkan ID pengguna.



\## 5. Perbandingan HTTP Method dan Hubungannya dengan Status Code



HTTP Method merupakan metode yang digunakan klien untuk menyampaikan tindakan yang ingin dilakukan terhadap resource pada server.



\### A. Perbandingan HTTP Method



| Method | Fungsi | Perubahan Data | Contoh Endpoint |

|---|---|---|---|

| GET | Mengambil data | Tidak mengubah data | `/posts/1` |

| POST | Membuat atau mengirim data baru | Menambahkan data | `/posts` |

| PUT | Memperbarui keseluruhan data | Mengganti representasi resource | `/posts/1` |

| PATCH | Memperbarui sebagian data | Mengubah field tertentu | `/posts/1` |

| DELETE | Menghapus data | Menghapus resource | `/posts/1` |



\### B. Hubungan HTTP Method dengan Status Code



Status code adalah kode yang dikirimkan server untuk menjelaskan hasil pemrosesan permintaan klien.



| Status Code | Arti | Contoh Penggunaan |

|---|---|---|

| 200 OK | Permintaan berhasil | GET berhasil mengambil data |

| 201 Created | Resource berhasil dibuat | POST berhasil membuat data |

| 204 No Content | Permintaan berhasil tanpa isi respons | DELETE berhasil |

| 400 Bad Request | Permintaan tidak valid | Format data yang dikirim salah |

| 401 Unauthorized | Autentikasi diperlukan atau tidak valid | Pengguna belum melakukan login |

| 403 Forbidden | Akses ditolak | Pengguna tidak memiliki izin |

| 404 Not Found | Resource tidak ditemukan | ID postingan tidak tersedia |

| 500 Internal Server Error | Terjadi kesalahan pada server | Server gagal memproses permintaan |



\### C. Penjelasan Perbedaan PUT dan PATCH



PUT digunakan untuk memperbarui keseluruhan representasi data suatu resource. Klien biasanya mengirimkan seluruh field yang diperlukan.



Contoh:



```json

{

&#x20; "userId": 1,

&#x20; "title": "Judul Baru",

&#x20; "body": "Isi postingan yang diperbarui"

}

```



PATCH digunakan untuk memperbarui sebagian field saja tanpa harus mengirim seluruh data.



Contoh:



```json

{

&#x20; "title": "Judul yang Diperbarui"

}

```



Dengan demikian, PUT lebih sesuai untuk pembaruan menyeluruh, sedangkan PATCH lebih sesuai untuk pembaruan sebagian.



\### D. Kesimpulan



Setiap HTTP Method mempunyai fungsi yang berbeda dalam komunikasi antara klien dan server. GET digunakan untuk membaca data, POST untuk membuat data, PUT untuk memperbarui keseluruhan data, PATCH untuk memperbarui sebagian data, dan DELETE untuk menghapus data.



Status code digunakan untuk menunjukkan apakah permintaan berhasil atau mengalami kesalahan. Contohnya, 200 menunjukkan permintaan berhasil, 201 menunjukkan data berhasil dibuat, 404 menunjukkan data tidak ditemukan, dan 500 menunjukkan kesalahan pada server.



\## 6. Kesimpulan Umum



Berdasarkan analisis yang telah dilakukan, REST API menyediakan endpoint untuk mengakses dan mengelola berbagai resource. Resource users dan posts mempunyai hubungan one-to-many melalui field `userId` pada posts. Penggunaan path parameter dan query parameter juga memiliki perbedaan sesuai tujuan pengambilan data.



Selain itu, pemahaman terhadap HTTP Method dan status code sangat penting agar komunikasi antara klien dan server dapat berjalan sesuai fungsi. Dengan memahami konsep tersebut, pengembang dapat membangun aplikasi berbasis API dengan struktur komunikasi yang lebih teratur.



\## 7. Referensi



1\. JSONPlaceholder. Guide — Fake Online REST API. https://jsonplaceholder.typicode.com/guide/

2\. JSONPlaceholder. Posts Resource. https://jsonplaceholder.typicode.com/posts/1

3\. JSONPlaceholder. Users Resource. https://jsonplaceholder.typicode.com/users/1

4\. MDN Web Docs. HTTP request methods. https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods

5\. MDN Web Docs. HTTP response status codes. https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status

