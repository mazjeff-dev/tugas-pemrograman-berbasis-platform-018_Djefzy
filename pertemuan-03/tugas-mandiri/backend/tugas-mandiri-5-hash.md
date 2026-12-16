# TUGAS MANDIRI 5

## Hashing Password dan Keamanan Secret

### 1. Tujuan

Praktikum ini bertujuan memahami proses hashing password menggunakan bcrypt, mengetahui perbedaan hashing dan enkripsi, serta memastikan informasi sensitif seperti JWT_SECRET dan token JWT tidak tersimpan dalam repositori Git.

### 2. Pengujian Hashing Menggunakan bcrypt

Pengujian dilakukan menggunakan pustaka bcryptjs dengan kata sandi yang sama, yaitu `sama`, dan nilai cost factor sebesar 10.

Perintah yang digunakan:

```powershell

node -e "console.log(require('bcryptjs').hashSync('sama', 10))"

```

Hasil pengujian:

**Hash pertama:**

```text

$2a$10$JI1dUA.88BS9N4mrYoT8UO3dJTjALQiUSSNZL6x8N9noCoeJ959ee

```

**Hash kedua:**

```text

$2a$10$gl3mNJFdR5NLQiyYkwrWxO9zXiEcLURiO1rph48GKCqUtolnfhR42

```

Kedua hasil hash berbeda walaupun menggunakan kata sandi yang sama. Hal ini terjadi karena bcrypt menggunakan salt acak pada setiap proses hashing.

### 3. Perbedaan Hashing dan Enkripsi

Hashing merupakan proses mengubah data menjadi nilai hash satu arah. Nilai hash tidak dirancang untuk dikembalikan menjadi kata sandi aslinya.

Enkripsi merupakan proses mengubah data menjadi bentuk yang tidak dapat dibaca tanpa kunci yang sesuai. Data terenkripsi dapat dikembalikan ke bentuk aslinya melalui proses dekripsi.

Dalam penyimpanan password, hashing lebih tepat digunakan karena sistem tidak perlu menyimpan kata sandi asli pengguna.

### 4. Fungsi bcrypt.compare

`bcrypt.compare()` digunakan untuk memeriksa apakah kata sandi yang dimasukkan pengguna sesuai dengan hash yang tersimpan di database.

Contoh:

```javascript

const cocok = await bcrypt.compare(

  password,

  user.passwordHash

);

```

Jika hasilnya `true`, kata sandi sesuai. Jika `false`, kata sandi tidak sesuai.

### 5. Fungsi Salt dan Cost Factor

**Salt** adalah nilai acak yang ditambahkan dalam proses hashing. Salt membuat kata sandi yang sama menghasilkan hash yang berbeda sehingga mempersulit penggunaan tabel hash yang telah disiapkan sebelumnya, seperti rainbow table.

**Cost factor** menentukan tingkat biaya komputasi proses hashing. Pada pengujian ini digunakan nilai 10. Semakin tinggi cost factor, semakin besar waktu komputasi yang diperlukan.

### 6. Pemeriksaan Keamanan File .env

Pemeriksaan dilakukan menggunakan perintah Git untuk memastikan file `.env` tidak terlacak dalam repositori.

Hasil pemeriksaan:

```text

AMAN: .env tidak terlacak Git

```

Kesimpulan: file `.env` tidak tercatat sebagai berkas yang dilacak Git. Informasi rahasia seperti `JWT_SECRET` sebaiknya tetap disimpan dalam file lingkungan dan tidak dimasukkan ke repositori.

### 7. Pemeriksaan Token JWT dalam Repositori

Pemeriksaan dilakukan menggunakan `git grep` untuk mencari pola token JWT pada berkas yang terlacak Git.

Hasil pemeriksaan:

```text

AMAN: tidak ditemukan pola token JWT pada berkas yang terlacak Git

```

Kesimpulan: tidak ditemukan pola token JWT pada berkas yang dilacak Git saat pemeriksaan dilakukan.

### 8. Kesimpulan

Hashing menggunakan bcrypt merupakan metode yang tepat untuk menyimpan password karena menggunakan salt dan menghasilkan nilai hash yang tidak dapat dikembalikan secara langsung menjadi password asli.

Pengujian menunjukkan bahwa dua proses hashing terhadap kata sandi yang sama menghasilkan nilai hash berbeda. Pemeriksaan Git juga menunjukkan bahwa file `.env` tidak terlacak dan tidak ditemukan pola token JWT dalam berkas yang terlacak Git.

Dengan demikian, penggunaan bcrypt serta pengelolaan secret dan token secara aman merupakan bagian penting dalam menjaga keamanan aplikasi.
