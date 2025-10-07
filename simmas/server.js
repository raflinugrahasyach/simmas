// server.js - Updated: Remove deprecated bodyParser, add dotenv for env vars, improve CORS, refine error handling, and ensure consistency
const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv'); // Added for environment variables

// Load environment variables from .env file
dotenv.config();

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/admin'); // Ganti user.js ke admin.js
const siswaRoutes = require('./routes/siswa');
const guruRoutes = require('./routes/guru');
const adminRouter = require('./routes/admin');
const dudiRoutes = require('./routes/dudi');
const magangRoutes = require('./routes/magang');
const logbookRoutes = require('./routes/logbook');
const schoolSettingsRoutes = require('./routes/school_settings');

const app = express();

// ===== CORS Configuration (HARUS DI ATAS!) =====
// Enhanced: Allow multiple origins if needed, and handle preflight OPTIONS
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'], // Add more if needed (e.g., for React default)
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Use built-in Express middleware (remove deprecated body-parser)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Serve static file upload
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes - PERHATIKAN: tambahkan /api prefix!
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes); // userRoutes sekarang admin.js
app.use('/api/siswa', siswaRoutes);
app.use('/api/guru', guruRoutes);
app.use('/api', adminRouter);
app.use('/api/dudi', dudiRoutes);
app.use('/api/magang', magangRoutes);
app.use('/api/logbook', logbookRoutes);
app.use('/api/school_settings', schoolSettingsRoutes);

// TEST ROUTE (dari versi berhasil – simple, ga ganggu)
app.get('/test', (req, res) => {
  res.json({ status: 'OK', message: 'Server is working!' });
});

// Global Error Handler - Enhanced with more details
app.use((err, req, res, next) => {
  console.error('Global error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method
  });
  res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

// 404 Handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Prevent auto-close (dari versi berhasil)
process.stdin.resume();

process.on('SIGINT', () => {
  console.log('\nShutting down...');
  process.exit(0);
});