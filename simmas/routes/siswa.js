// siswa.js - Tambah middleware auth
const express = require('express');
const { PrismaClient } = require('../generated/prisma');
const jwt = require('jsonwebtoken');
const { authenticate, authorize } = require('../middleware/auth');

const prisma = new PrismaClient();
const router = express.Router();

// ✅ Ambil data siswa berdasarkan user yang login (HARUS SEBELUM /:id)
router.get('/nama', authenticate, authorize(['siswa']), async (req, res) => {
  try {
    // Cari siswa berdasarkan user_id dari token
    const siswa = await prisma.siswa.findFirst({
      where: { user_id: req.user.id },
      include: { user: true }
    });
    
    if (!siswa) {
      return res.status(404).json({ error: 'Data siswa tidak ditemukan' });
    }
    
    // Return data siswa
    res.json({
      id: siswa.id,
      nama: siswa.nama,
      email: siswa.user.email
    });
  } catch (error) {
    console.error('Error fetching siswa:', error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Ambil semua siswa - admin/guru
router.get('/', authenticate, authorize(['admin', 'guru']), async (req, res) => {
  try {
    const siswa = await prisma.siswa.findMany({ include: { user: true } });
    res.json(siswa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Ambil siswa by ID - admin/guru
router.get('/:id', authenticate, authorize(['admin', 'guru']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });

  try {
    const siswa = await prisma.siswa.findUnique({
      where: { id: parseInt(id) },
      include: { user: true },
    });
    if (!siswa) return res.status(404).json({ error: 'Siswa tidak ditemukan' });
    res.json(siswa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Tambah siswa - admin
router.post('/', authenticate, authorize(['admin']), async (req, res) => {
  const { user_id, nama, nis, kelas, jurusan, alamat, telepon } = req.body;
  if (!nama || !nis) return res.status(400).json({ error: 'Nama dan NIS wajib' });

  try {
    const newSiswa = await prisma.siswa.create({
      data: { user_id, nama, nis, kelas, jurusan, alamat, telepon },
    });
    res.json(newSiswa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Update siswa - admin
router.put('/:id', authenticate, authorize(['admin']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });
  const { nama, nis, kelas, jurusan, alamat, telepon } = req.body;

  try {
    const updatedSiswa = await prisma.siswa.update({
      where: { id: parseInt(id) },
      data: { nama, nis, kelas, jurusan, alamat, telepon },
    });
    res.json(updatedSiswa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Hapus siswa - admin
router.delete('/:id', authenticate, authorize(['admin']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });

  try {
    await prisma.siswa.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'Siswa berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;