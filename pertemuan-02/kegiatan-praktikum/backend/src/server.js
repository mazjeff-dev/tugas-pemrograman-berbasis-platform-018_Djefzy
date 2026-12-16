const path = require('path');

// Memuat konfigurasi dari file .env
process.loadEnvFile(path.join(__dirname, '..', '.env'));

const app = require('./app');
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
