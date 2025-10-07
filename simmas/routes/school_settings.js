// school_settings.js - Ganti db.query ke Prisma untuk konsistensi (asumsi model Prisma ada SchoolSettings)
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const { PrismaClient } = require('../generated/prisma');
const { authenticate, authorize } = require('../middleware/auth');

const prisma = new PrismaClient();

// Buat direktori uploads/logos jika belum ada
const uploadDir = path.join(__dirname, '..', 'uploads', 'logos');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Setup multer untuk upload logo
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `logo-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage });

// =============================== GET Download PDF ===============================
router.get('/download-pdf', authenticate, authorize(['admin']), async (req, res) => {
  console.log('=== DOWNLOAD PDF HIT ===', req.method, req.url);
  try {
    // Ambil data DB
    const settings = await prisma.schoolSettings.findFirst();
    console.log('DB data:', settings ? 'Ada' : 'Kosong');

    if (!settings) {
      return res.status(404).json({ message: 'Data sekolah belum ada' });
    }

    // Buat PDF buffer secara synchronous-like
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const chunks = [];

    return new Promise((resolve, reject) => {
      doc.on('data', chunk => chunks.push(chunk));
      doc.on('end', () => {
        const pdfBuffer = Buffer.concat(chunks);
        console.log('PDF ready, size:', pdfBuffer.length);

        res.set('Content-Type', 'application/pdf');
        res.set('Content-Disposition', `attachment; filename=Sertifikat_Magang_${new Date().toISOString().split('T')[0]}.pdf`);
        res.set('Content-Length', pdfBuffer.length);
        res.status(200).send(pdfBuffer);
        resolve(null);
      });
      doc.on('error', reject);

      // Tambah Logo
      if (settings.logo_url) {
        try {
          let cleanPath = settings.logo_url.startsWith('/') ? settings.logo_url.slice(1) : settings.logo_url;
          const logoPath = path.join(__dirname, '..', cleanPath);
          if (fs.existsSync(logoPath)) {
            doc.image(logoPath, 50, 50, { width: 80, height: 80 });
          }
        } catch (err) {
          console.log('Logo error:', err.message);
        }
      }

      // Konten PDF
      let y = settings.logo_url ? 140 : 80;
      doc.fontSize(18).font('Helvetica-Bold').text(settings.nama_sekolah || '-', { x: 50, y, align: 'center', width: 500 });
      y += 30;
      doc.fontSize(10).font('Helvetica').text(settings.alamat || '-', { x: 50, y, align: 'center', width: 500 });
      y += 20;
      doc.fontSize(10).text(`Telp: ${settings.telepon || '-'} | Email: ${settings.email || '-'}` , { x: 50, y, align: 'center', width: 500 });
      y += 30;
      doc.lineWidth(1).moveTo(50, y).lineTo(550, y).stroke();
      y += 40;
      doc.fontSize(24).font('Helvetica-Bold').text('SERTIFIKAT MAGANG', { x: 50, y, align: 'center', width: 500 });

      // Footer
      const footerY = doc.page.height - 80;
      doc.fontSize(12).text(`Kepala Sekolah: ${settings.kepala_sekolah || '-'}` , 50, footerY, { width: 500, align: 'left' });
      doc.fontSize(9).text(`Generated: ${new Date().toLocaleString('id-ID')}`, 50, footerY + 20, { width: 500, align: 'center' });

      doc.end();
      console.log('PDF end called');
    });

  } catch (error) {
    console.error('PDF generation error:', error);
    res.status(500).json({ message: error.message });
  }
});

// ===============================
// 🔹 GET - Ambil pengaturan sekolah
// ===============================
router.get('/', authenticate, authorize(['admin']), async (req, res) => {
  try {
    console.log('GET school_settings called');
    const settings = await prisma.schoolSettings.findFirst();

    if (!settings) {
      console.log('No settings found, returning 404');
      return res.status(404).json({ message: 'Pengaturan belum ada' });
    }
    console.log('Settings retrieved successfully');
    res.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ===============================
// 🔹 POST - Buat pengaturan baru
// ===============================
router.post('/', authenticate, authorize(['admin']), upload.single('logo'), async (req, res) => {
  try {
    console.log('POST school_settings called with body:', req.body);
    const { nama_sekolah, alamat, telepon, email, website, kepala_sekolah, npsn } = req.body;
    const logo_url = req.file ? `/uploads/logos/${req.file.filename}` : null;
    console.log('Logo URL:', logo_url);

    const settings = await prisma.schoolSettings.create({
      data: {
        logo_url,
        nama_sekolah,
        alamat,
        telepon,
        email,
        website,
        kepala_sekolah,
        npsn
      }
    });

    console.log('POST successful, new ID:', settings.id);
    res.status(201).json({ id: settings.id, message: 'Pengaturan berhasil dibuat' });
  } catch (error) {
    console.error('Error creating settings:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ===============================
// 🔹 PUT - Update pengaturan sekolah
// ===============================
router.put('/:id', authenticate, authorize(['admin']), upload.single('logo'), async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_sekolah, alamat, telepon, email, website, kepala_sekolah, npsn } = req.body;

    console.log('Update request received:', { id, body: req.body, file: req.file ? 'exists' : 'no file' });

    const updateData = {
      nama_sekolah,
      alamat,
      telepon,
      email,
      website,
      kepala_sekolah,
      npsn,
    };

    if (req.file) {
      // Hapus logo lama jika ada
      const oldSettings = await prisma.schoolSettings.findUnique({ where: { id: parseInt(id) } });
      if (oldSettings && oldSettings.logo_url) {
        const oldLogoPath = path.join(__dirname, '..', oldSettings.logo_url);
        if (fs.existsSync(oldLogoPath)) {
          fs.unlinkSync(oldLogoPath);
          console.log('Old logo deleted');
        }
      }
      
      updateData.logo_url = `/uploads/logos/${req.file.filename}`;
    }

    const settings = await prisma.schoolSettings.update({
      where: { id: parseInt(id) },
      data: updateData,
    });
    
    console.log('Update successful:', settings);
    res.json({ message: 'Pengaturan berhasil diperbarui', data: settings });
  } catch (error) {
    console.error('Error updating settings:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

module.exports = router;