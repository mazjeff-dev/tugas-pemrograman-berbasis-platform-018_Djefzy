const express = require('express');
const { jadwal, peserta, users } = require('../data/mock');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/rekap', requireAuth, requireRole('ADMIN'), (req, res) => {
  return res.status(200).json({
    status: true,
    message: 'Data rekap berhasil diambil.',
    data: {
      totalJadwal: jadwal.length,
      totalPeserta: peserta.length,
      totalPengguna: users.length,
    },
  });
});

module.exports = router;
