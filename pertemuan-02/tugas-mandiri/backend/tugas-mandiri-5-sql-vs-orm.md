\# Tugas Mandiri 5 – SQL Raw vs ORM



\## Identitas

\- \*\*Nama:\*\* Romeo Djefzy Romadhoni

\- \*\*NIM:\*\* 2024520022

\- \*\*Program Studi:\*\* Informatika

\- \*\*Universitas:\*\* Universitas Madura (UNIRA)



\## 1. Tujuan

Memahami perbedaan penggunaan SQL Raw dan ORM dalam mengakses database serta mengetahui manfaat ORM dalam pengembangan aplikasi.



\## 2. Contoh Kasus



Kasus yang digunakan adalah mengambil data jadwal berdasarkan ID jadwal 1001 dari database.



\### A. Menggunakan SQL Raw



Contoh perintah SQL:



```sql

SELECT \*

FROM "Jadwal"

WHERE id = 1001;

```



Penjelasan:

\- `SELECT \*` digunakan untuk mengambil seluruh kolom data.

\- `FROM "Jadwal"` menentukan tabel yang akan diakses.

\- `WHERE id = 1001` digunakan untuk mengambil jadwal dengan ID 1001.



\### B. Menggunakan ORM Prisma



Contoh kode Prisma:



```javascript

const jadwal = await prisma.jadwal.findUnique({

&#x20; where: {

&#x20;   id: 100

