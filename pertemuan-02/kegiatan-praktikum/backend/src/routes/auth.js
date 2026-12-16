const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { users } = require('../data/mock');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

const publicUser = (user) => ({
  id: user.id,
  nim: user.nim,
  nama: user.nama,
  role: user.role,
});

// Registrasi akun mahasiswa
router.post('/register', async (req, res) => {
  try {
    const { nim, nama, password } = req.body;

    if (!nim || !nama || !password) {
      return res.status(400).json({
        status: false,
        message: 'NIM, nama, dan password wajib diisi.',
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        status: false,
        message: 'Password minimal 6 karakter.',
      });
    }

    const existingUser = users.find((user) => user.nim === String(nim));

    if (existingUser) {
      return res.status(409).json({
        status: false,
        message: 'NIM sudah terdaftar.',
      });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);

    const newUser = {
      id: users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1,
      nim: String(nim),
      nama: String(nama),
      role: 'MAHASISWA',
      passwordHash,
    };

    users.push(newUser);

    return res.status(201).json({
      status: true,
      message: 'Registrasi berhasil.',
      data: publicUser(newUser),
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: 'Terjadi kesalahan pada server.',
    });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { nim, password } = req.body;

    if (!nim || !password) {
      return res.status(400).json({
        status: false,
        message: 'NIM dan password wajib diisi.',
      });
    }

    const user = users.find((item) => item.nim === String(nim));

    if (!user || !(await bcrypt.compare(String(password), user.passwordHash))) {
      return res.status(401).json({
        status: false,
        message: 'NIM atau password salah.',
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        nim: user.nim,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );

    return res.status(200).json({
      status: true,
      message: 'Login berhasil.',
      data: {
        user: publicUser(user),
        token,
      },
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: 'Terjadi kesalahan pada server.',
    });
  }
});

// Profil pengguna yang sedang login
router.get('/me', requireAuth, (req, res) => {
  const user = users.find((item) => item.id === req.user.id);

  if (!user) {
    return res.status(404).json({
      status: false,
      message: 'Pengguna tidak ditemukan.',
    });
  }

  return res.status(200).json({
    status: true,
    message: 'Profil pengguna berhasil diambil.',
    data: publicUser(user),
  });
});

module.exports = router;
