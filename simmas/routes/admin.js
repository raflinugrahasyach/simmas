// admin.js - Fixed field names untuk Dudi
const express = require('express');
const bcrypt = require('bcryptjs');

const { PrismaClient } = require('../generated/prisma');
const { authenticate, authorize } = require('../middleware/auth');

const prisma = new PrismaClient();
const router = express.Router();

// ✅ Ambil semua user (hanya admin)
router.get('/users', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const users = await prisma.users.findMany();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Tambah user baru (hanya admin) - tambah hash password
router.post('/users', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'Semua field wajib diisi' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prisma.users.create({
      data: { name, email, password: hashedPassword, role }
    });
    res.json(newUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update user (hanya admin) - hash password kalau diupdate
router.put('/users/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body;

    if (isNaN(Number(id))) {
      return res.status(400).json({ error: 'ID harus berupa angka' });
    }

    const updateData = { name, email, role };
    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await prisma.users.update({
      where: { id: Number(id) },
      data: updateData
    });
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Hapus user (hanya admin) - tambah check ID
router.delete('/users/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(Number(id))) {
      return res.status(400).json({ error: 'ID harus berupa angka' });
    }

    await prisma.users.delete({ where: { id: Number(id) } });
    res.json({ message: 'User berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET /magang - Fixed field names untuk Dudi
router.get('/magang', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { status, limit: limitStr, sortBy } = req.query;

    const whereClause = {};
    if (status) {
      whereClause.status = status;
    }

    const take = limitStr ? parseInt(limitStr, 10) : undefined;
    const orderBy = sortBy === 'terbaru' ? { created_at: 'desc' } : undefined;

    const data = await prisma.magang.findMany({
      where: whereClause,
      include: {
        siswa: {
          select: {
            id: true,
            nama: true,
            nis: true,
            kelas: true,
            jurusan: true
          }
        },
        guru: {
          select: {
            id: true,
            nama: true,
            nip: true
          }
        },
        dudi: {
          select: {
            id: true,
            nama_perusahaan: true,
            alamat: true,
            penanggung_jawab: true,  // ✅ Fixed: gunakan penanggung_jawab bukan pj_nama
            telepon: true,
            email: true,
            status: true
          }
        }
      },
      take,
      orderBy
    });

    // Transform data untuk frontend
    const transformedData = data.map(m => ({
      id: m.id,
      studentName: m.siswa?.nama || 'Unknown',
      dudiName: m.dudi?.nama_perusahaan || 'Unknown',
      startDate: m.tanggal_mulai ? new Date(m.tanggal_mulai).toLocaleDateString('id-ID') : '-',
      endDate: m.tanggal_selesai ? new Date(m.tanggal_selesai).toLocaleDateString('id-ID') : '-',
      status: m.status || 'unknown',
      siswa: m.siswa,
      guru: m.guru,
      dudi: m.dudi
    }));

    res.json(transformedData);
  } catch (err) {
    console.error("Error GET /magang:", err.stack);
    res.status(500).json({ error: err.message, details: "Failed to fetch magang data" });
  }
});

// ✅ POST /magang - Create new magang
router.post('/magang', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { siswa_id, guru_id, dudi_id, status, tanggal_mulai, tanggal_selesai } = req.body;
    if (!siswa_id || !guru_id || !dudi_id) {
      return res.status(400).json({ error: 'ID siswa, guru, dan dudi wajib diisi' });
    }

    const newMagang = await prisma.magang.create({
      data: { 
        siswa_id: Number(siswa_id), 
        guru_id: Number(guru_id), 
        dudi_id: Number(dudi_id), 
        status, 
        tanggal_mulai: tanggal_mulai ? new Date(tanggal_mulai) : null, 
        tanggal_selesai: tanggal_selesai ? new Date(tanggal_selesai) : null 
      }
    });
    res.json(newMagang);
  } catch (err) {
    console.error("Error POST /magang:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ PUT /magang/:id - Update magang
router.put('/magang/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { status, nilai_akhir, tanggal_mulai, tanggal_selesai } = req.body;

    if (isNaN(Number(id))) {
      return res.status(400).json({ error: 'ID harus berupa angka' });
    }

    const updateData = {};
    if (status !== undefined) updateData.status = status;
    if (nilai_akhir !== undefined) updateData.nilai_akhir = Number(nilai_akhir);
    if (tanggal_mulai !== undefined) updateData.tanggal_mulai = new Date(tanggal_mulai);
    if (tanggal_selesai !== undefined) updateData.tanggal_selesai = new Date(tanggal_selesai);

    const updated = await prisma.magang.update({
      where: { id: Number(id) },
      data: updateData
    });
    res.json(updated);
  } catch (err) {
    console.error("Error PUT /magang:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ DELETE /magang/:id - Delete magang
router.delete('/magang/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(Number(id))) {
      return res.status(400).json({ error: 'ID harus berupa angka' });
    }

    await prisma.magang.delete({ where: { id: Number(id) } });
    res.json({ message: 'Data magang berhasil dihapus' });
  } catch (err) {
    console.error("Error DELETE /magang:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;