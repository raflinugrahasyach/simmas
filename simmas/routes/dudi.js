// dudi.js - Tambah query params (limit), studentCount via _count
const express = require('express');
const { PrismaClient } = require('../generated/prisma');
const { authenticate, authorize } = require('../middleware/auth');

const prisma = new PrismaClient();
const router = express.Router();

// ✅ Ambil semua DUDI - admin/guru only, dengan limit dan studentCount
router.get('/', authenticate, authorize(['admin', 'guru']), async (req, res) => {
  try {
    const { limit } = req.query; // e.g., ?limit=3
    const take = limit ? parseInt(limit) : undefined;

    const dudi = await prisma.dudi.findMany({
      take,
      include: { 
        user: true,
        _count: {
          select: {
            magang: {
              where: { status: { in: ['berlangsung', 'pending'] } } // Hanya magang aktif
            }
          }
        }
      },
      orderBy: { created_at: 'desc' }
    });

    // Transform untuk frontend (match interface: name, address, phone, studentCount)
    const formatted = dudi.map(d => ({
      id: d.id,
      name: d.nama_perusahaan,
      address: d.alamat,
      phone: d.telepon,
      studentCount: d._count.magang
    }));

    console.log(`Fetched ${formatted.length} DUDI${limit ? ` (limited to ${limit})` : ''}`);
    res.json(formatted);
  } catch (error) {
    console.error('DUDI fetch error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Ambil DUDI by ID - admin/guru only
router.get('/:id', authenticate, authorize(['admin', 'guru']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });

  try {
    const dudi = await prisma.dudi.findUnique({
      where: { id: parseInt(id) },
      include: { user: true },
    });
    if (!dudi) return res.status(404).json({ error: 'DUDI tidak ditemukan' });
    res.json(dudi);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Tambah DUDI - admin only
router.post('/', authenticate, authorize(['admin']), async (req, res) => {
  const { user_id, nama_perusahaan, alamat, telepon, email, penanggung_jawab, status } = req.body;
  if (!nama_perusahaan || !alamat) return res.status(400).json({ error: 'Nama dan alamat wajib' });

  try {
    const newDudi = await prisma.dudi.create({
      data: { user_id, nama_perusahaan, alamat, telepon, email, penanggung_jawab, status },
    });
    res.json(newDudi);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Update DUDI - admin only
router.put('/:id', authenticate, authorize(['admin']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });
  const { nama_perusahaan, alamat, telepon, email, penanggung_jawab, status } = req.body;

  try {
    const updatedDudi = await prisma.dudi.update({
      where: { id: parseInt(id) },
      data: { nama_perusahaan, alamat, telepon, email, penanggung_jawab, status },
    });
    res.json(updatedDudi);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Hapus DUDI - admin only
router.delete('/:id', authenticate, authorize(['admin']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });

  try {
    await prisma.dudi.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'DUDI berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;