// logbook.js - Fixed query params & authorization
const express = require('express');
const { PrismaClient } = require('../generated/prisma');
const { authenticate, authorize } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const prisma = new PrismaClient();
const router = express.Router();

// 📂 Setup multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_'));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype.toLowerCase());

    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Hanya file PDF, DOC, DOCX, JPG, dan PNG yang diperbolehkan!'));
    }
  },
});

// ✅ Ambil semua logbook dengan filter tanggal, sort, limit
// FIXED: Allow admin access too
router.get('/', authenticate, authorize(['guru', 'admin', 'siswa']), async (req, res) => {
  try {
    console.log('Fetching logbook with queries:', req.query);
    
    const { tanggal, sortBy, limit } = req.query;
    const take = limit ? parseInt(limit) : undefined;
    const orderBy = sortBy === 'terbaru' ? { created_at: 'desc' } : { tanggal: 'desc' };

    let whereClause = {};
    if (tanggal) {
      // Parse tanggal dengan benar
      const targetDate = new Date(tanggal);
      const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
      const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));
      
      whereClause.tanggal = {
        gte: startOfDay,
        lte: endOfDay
      };
    }

    const logbooks = await prisma.logbook.findMany({
      where: whereClause,
      take,
      orderBy,
      include: {
        magang: {
          include: {
            siswa: true,
            guru: true,
            dudi: true,
          },
        },
      },
    });

    console.log(`Found ${logbooks.length} logbooks`);

    // Transform untuk frontend
    const formatted = logbooks.map((log) => ({
      id: log.id,
      kegiatan: log.kegiatan,
      tanggal: log.tanggal.toISOString().split('T')[0],
      kendala: log.kendala || '-',
      status: log.status_verifikasi || 'pending',
      // Additional fields if needed
      magang_id: log.magang_id,
      siswa: log.magang?.siswa?.nama || 'N/A',
      file: log.file
    }));

    res.json(formatted);
  } catch (err) {
    console.error('Logbook fetch error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Ambil logbook by ID
router.get('/:id', authenticate, authorize(['siswa', 'guru', 'admin']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });

  try {
    const logbook = await prisma.logbook.findUnique({
      where: { id: parseInt(id) },
      include: {
        magang: {
          include: {
            siswa: true,
            guru: true,
            dudi: true,
          },
        },
      },
    });
    if (!logbook) return res.status(404).json({ error: 'Logbook tidak ditemukan' });
    res.json(logbook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📝 Siswa input logbook dengan upload file
router.post('/', authenticate, authorize(['siswa']), upload.single('file'), async (req, res) => {
  const { magang_id, tanggal, kegiatan, kendala } = req.body;

  if (!magang_id || !tanggal || !kegiatan) {
    return res.status(400).json({ error: 'Magang ID, tanggal, dan kegiatan wajib' });
  }

  try {
    const newLogbook = await prisma.logbook.create({
      data: {
        magang_id: parseInt(magang_id),
        tanggal: new Date(tanggal),
        kegiatan,
        kendala,
        file: req.file ? `/uploads/${req.file.filename}` : null,
        status_verifikasi: 'pending',
      },
    });
    res.json(newLogbook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Guru verifikasi logbook
router.put('/:id/verifikasi', authenticate, authorize(['guru']), async (req, res) => {
  const { status_verifikasi, catatan_guru } = req.body;

  if (!status_verifikasi) {
    return res.status(400).json({ error: 'Status verifikasi wajib' });
  }

  try {
    const logbook = await prisma.logbook.update({
      where: { id: parseInt(req.params.id) },
      data: { status_verifikasi, catatan_guru },
    });
    res.json(logbook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Hapus logbook (admin/guru)
router.delete('/:id', authenticate, authorize(['guru', 'admin']), async (req, res) => {
  const { id } = req.params;
  if (isNaN(Number(id))) return res.status(400).json({ error: 'ID harus angka' });

  try {
    const logbook = await prisma.logbook.findUnique({ where: { id: parseInt(id) } });
    if (logbook && logbook.file) {
      const filePath = path.join(__dirname, '..', logbook.file);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log('File deleted:', filePath);
      }
    }

    await prisma.logbook.delete({ where: { id: parseInt(id) } });
    console.log(`Logbook ${id} deleted`);
    res.json({ message: 'Logbook berhasil dihapus' });
  } catch (err) {
    console.error('Logbook delete error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;