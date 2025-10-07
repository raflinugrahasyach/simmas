// guru.js - Tambah middleware auth
const express = require('express');
const { PrismaClient } = require('../generated/prisma');
const { authenticate, authorize } = require('../middleware/auth');

const prisma = new PrismaClient();
const router = express.Router();

// ✅ Ambil semua guru - admin/guru
router.get('/', authenticate, authorize(['admin', 'guru']), async (req, res) => {
  try {
    const guru = await prisma.guru.findMany({ include: { user: true } });
    res.json(guru);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Ambil guru by ID - admin/guru
router.get('/:id', authenticate, authorize(['admin', 'guru']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });

  try {
    const guru = await prisma.guru.findUnique({
      where: { id: parseInt(id) },
      include: { user: true },
    });
    if (!guru) return res.status(404).json({ error: 'Guru tidak ditemukan' });
    res.json(guru);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Tambah guru - admin
router.post('/', authenticate, authorize(['admin']), async (req, res) => {
  const { user_id, nip, nama, alamat, telepon } = req.body;
  if (!nip || !nama) return res.status(400).json({ error: 'NIP dan nama wajib' });

  try {
    const newGuru = await prisma.guru.create({
      data: { user_id, nip, nama, alamat, telepon },
    });
    res.json(newGuru);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Update guru - admin
router.put('/:id', authenticate, authorize(['admin']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });
  const { nip, nama, alamat, telepon } = req.body;

  try {
    const updatedGuru = await prisma.guru.update({
      where: { id: parseInt(id) },
      data: { nip, nama, alamat, telepon },
    });
    res.json(updatedGuru);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Hapus guru - admin
router.delete('/:id', authenticate, authorize(['admin']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });

  try {
    await prisma.guru.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'Guru berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;