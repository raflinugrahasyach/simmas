// auth.js - Updated with more detailed validation and error handling
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('../generated/prisma');

const prisma = new PrismaClient();
const router = express.Router();

// Helper function for email validation
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// 📝 Register - Enhanced validation (email format, password length, unique checks)
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  // Check for missing fields
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Semua field (name, email, password) wajib diisi' });
  }

  // Validate email format
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Format email tidak valid' });
  }

  // Validate password length
  if (password.length < 8) {
    return res.status(400).json({ error: 'Password harus minimal 8 karakter' });
  }

  try {
    // Check for existing email
    const existingUser = await prisma.users.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: 'Email sudah terdaftar' }); // 409 Conflict for duplicates
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user with default role
    const newUser = await prisma.users.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'siswa', // default siswa
      },
    });

    res.status(201).json({ message: 'Registrasi berhasil', user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role } });
  } catch (err) {
    console.error('Register error:', err); // Log for debugging
    res.status(500).json({ error: 'Terjadi kesalahan server saat registrasi', details: err.message });
  }
});

// 🔑 Login - Enhanced validation and error handling
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // Check for missing fields
  if (!email || !password) {
    return res.status(400).json({ error: 'Email dan password wajib diisi' });
  }

  // Validate email format
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Format email tidak valid' });
  }

  try {
    // Find user
    const user = await prisma.users.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ error: 'User dengan email tersebut tidak ditemukan' });
    }

    // Compare password
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: 'Password tidak sesuai' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Login berhasil',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Login error:', err); // Log for debugging
    res.status(500).json({ error: 'Terjadi kesalahan server saat login', details: err.message });
  }
});

// 🔓 Logout - Client-side, but added basic handling
router.post('/logout', (req, res) => {
  // In a real scenario, you might invalidate tokens server-side, but for JWT, it's client-side
  res.json({ message: 'Logout berhasil. Hapus token di sisi client untuk keamanan.' });
});

module.exports = router;