// magang.js - Fixed: gunakan penanggung_jawab, bukan pj_nama
const express = require('express');
const { PrismaClient } = require('../generated/prisma');
const { authenticate, authorize } = require('../middleware/auth');

const prisma = new PrismaClient();
const router = express.Router();

// 📋 GET All Magang dengan filter status & limit (dengan join siswa, guru, dudi)
router.get('/', authenticate, async (req, res) => {
  try {
    console.log('Fetching magang data with queries:', req.query);
    const { status, limit } = req.query;
    const take = limit ? parseInt(limit) : undefined;
    
    let whereClause = {};
    if (status) {
      whereClause.status = status;
    }

    const magang = await prisma.magang.findMany({
      where: whereClause,
      take,
      include: {
        siswa: {
          select: {
            id: true,
            nama: true,
            nis: true,
            kelas: true,
            jurusan: true,
          }
        },
        guru: {
          select: {
            id: true,
            nama: true,
            nip: true,
          }
        },
        dudi: {
          select: {
            id: true,
            nama_perusahaan: true,
            alamat: true,
            penanggung_jawab: true,  // ✅ FIXED: gunakan penanggung_jawab
            telepon: true,
            email: true,
          }
        }
      },
      orderBy: { created_at: 'desc' }
    });

    console.log(`Found ${magang.length} magang records${status ? ` with status ${status}` : ''}${limit ? ` (limited to ${limit})` : ''}`);

    // Transform data untuk frontend
    const result = magang.map(m => ({
      id: m.id,
      siswa_id: m.siswa_id,
      nama_siswa: m.siswa?.nama || 'N/A',
      nis: m.siswa?.nis || 'N/A',
      kelas: m.siswa?.kelas || 'N/A',
      jurusan: m.siswa?.jurusan || 'N/A',
      guru_id: m.guru_id,
      nama_guru: m.guru?.nama || 'N/A',
      nip: m.guru?.nip || 'N/A',
      dudi_id: m.dudi_id,
      nama_dudi: m.dudi?.nama_perusahaan || 'N/A',
      alamat_dudi: m.dudi?.alamat || 'N/A',
      pj_dudi: m.dudi?.penanggung_jawab || 'N/A',  // ✅ FIXED
      tanggal_mulai: m.tanggal_mulai ? m.tanggal_mulai.toISOString().split('T')[0] : null,
      tanggal_selesai: m.tanggal_selesai ? m.tanggal_selesai.toISOString().split('T')[0] : null,
      status: m.status ? m.status.toLowerCase() : 'pending',
      nilai_akhir: m.nilai_akhir ? parseFloat(m.nilai_akhir) : null,
      // ✅ Tambahan untuk AdminDashboard transform
      studentName: m.siswa?.nama || 'Unknown',
      dudiName: m.dudi?.nama_perusahaan || 'Unknown',
      startDate: m.tanggal_mulai ? new Date(m.tanggal_mulai).toLocaleDateString('id-ID') : '-',
      endDate: m.tanggal_selesai ? new Date(m.tanggal_selesai).toLocaleDateString('id-ID') : '-',
    }));

    res.json(result);
  } catch (err) {
    console.error('Error fetching magang:', err);
    res.status(500).json({ error: err.message, details: 'Failed to fetch magang data' });
  }
});

// ➕ CREATE Magang - tambah validation
router.post('/', authenticate, authorize(['guru', 'admin']), async (req, res) => {
  const { siswa_id, dudi_id, guru_id, tanggal_mulai, tanggal_selesai, status } = req.body;

  if (!siswa_id || !dudi_id || !guru_id || !tanggal_mulai || !tanggal_selesai) {
    return res.status(400).json({ error: 'Semua field wajib diisi kecuali status' });
  }

  try {
    console.log('Creating magang:', { siswa_id, dudi_id, guru_id, status });
    
    const magang = await prisma.magang.create({
      data: {
        siswa_id: parseInt(siswa_id),
        dudi_id: parseInt(dudi_id),
        guru_id: parseInt(guru_id),
        status: status || 'pending',
        tanggal_mulai: new Date(tanggal_mulai),
        tanggal_selesai: new Date(tanggal_selesai),
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    
    console.log('Magang created successfully:', magang.id);
    res.json(magang);
  } catch (err) {
    console.error('Error creating magang:', err);
    res.status(500).json({ error: err.message, details: 'Failed to create magang' });
  }
});

// ✏️ UPDATE Magang - tambah validation ID
router.put('/:id', authenticate, authorize(['guru', 'admin']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });

  const { tanggal_mulai, tanggal_selesai, status, nilai_akhir } = req.body;

  try {
    console.log('Updating magang:', id);
    
    const updateData = {
      tanggal_mulai: new Date(tanggal_mulai),
      tanggal_selesai: new Date(tanggal_selesai),
      status,
      updated_at: new Date(),
    };

    if (nilai_akhir !== null && nilai_akhir !== undefined && nilai_akhir !== '') {
      updateData.nilai_akhir = parseFloat(nilai_akhir);
    } else {
      updateData.nilai_akhir = null;
    }

    const magang = await prisma.magang.update({
      where: { id: parseInt(id) },
      data: updateData,
    });
    
    console.log('Magang updated successfully');
    res.json(magang);
  } catch (err) {
    console.error('Error updating magang:', err);
    res.status(500).json({ error: err.message, details: 'Failed to update magang' });
  }
});

// 🗑️ DELETE Magang
router.delete('/:id', authenticate, authorize(['guru', 'admin']), async (req, res) => {
  try {
    const { id } = req.params;
    console.log('Deleting magang:', id);
    
    await prisma.magang.delete({
      where: { id: parseInt(id) }
    });
    
    console.log('Magang deleted successfully');
    res.json({ message: 'Data berhasil dihapus' });
  } catch (err) {
    console.error('Error deleting magang:', err);
    res.status(500).json({ error: err.message, details: 'Failed to delete magang' });
  }
});

// 📝 Siswa daftar magang
router.post('/daftar', authenticate, authorize(['siswa']), async (req, res) => {
  const { dudi_id, guru_id, tanggal_mulai, tanggal_selesai } = req.body;

  try {
    console.log('Siswa registering for magang');
    
    const magang = await prisma.magang.create({
      data: {
        siswa_id: req.user.id,
        dudi_id: parseInt(dudi_id),
        guru_id: parseInt(guru_id),
        status: 'pending',
        tanggal_mulai: new Date(tanggal_mulai),
        tanggal_selesai: new Date(tanggal_selesai),
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
    
    console.log('Siswa registered successfully');
    res.json(magang);
  } catch (err) {
    console.error('Error creating magang:', err);
    res.status(500).json({ error: err.message, details: 'Failed to register magang' });
  }
});

// ⭐ Guru beri nilai akhir
router.put('/:id/nilai', authenticate, authorize(['guru']), async (req, res) => {
  const { nilai_akhir } = req.body;

  try {
    console.log('Updating nilai for magang:', req.params.id);
    
    const magang = await prisma.magang.update({
      where: { id: parseInt(req.params.id) },
      data: { 
        nilai_akhir: parseFloat(nilai_akhir), 
        status: 'selesai',
        updated_at: new Date(),
      },
    });
    
    console.log('Nilai updated successfully');
    res.json(magang);
  } catch (err) {
    console.error('Error updating nilai:', err);
    res.status(500).json({ error: err.message, details: 'Failed to update nilai' });
  }
});

// 📊 Monitoring siswa bimbingan by guru_id
router.get('/guru/:guruId', authenticate, async (req, res) => {
  try {
    console.log('Fetching magang for guru:', req.params.guruId);
    
    const magang = await prisma.magang.findMany({
      where: { guru_id: parseInt(req.params.guruId) },
      include: { 
        siswa: true, 
        dudi: true,
        guru: true
      },
    });
    
    console.log(`Found ${magang.length} magang records for guru`);
    res.json(magang);
  } catch (error) {
    console.error('Error monitoring:', error);
    res.status(500).json({ error: 'Gagal ambil data monitoring', details: error.message });
  }
});

module.exports = router;