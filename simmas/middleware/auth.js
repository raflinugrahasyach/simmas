// middleware/auth.js - Updated: Add error logging, more detailed messages, and ensure consistency with other files
const jwt = require('jsonwebtoken');

// Middleware cek JWT - Enhanced with logging
function authenticate(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    console.error('Authentication failed: No authorization header');
    return res.status(401).json({ error: 'Token tidak ada, silakan login dulu' });
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    console.error('Authentication failed: Invalid token format');
    return res.status(401).json({ error: 'Token tidak valid' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key');
    req.user = decoded; // { id, role }
    next();
  } catch (err) {
    console.error('JWT verification error:', err.message); // Log error details
    return res.status(403).json({ error: 'Token tidak valid atau sudah expired', details: err.message });
  }
}

// Middleware cek role tertentu - Added logging for denied access
function authorize(roles = []) {
  return (req, res, next) => {
    // Kalau roles kosong, berarti semua role boleh masuk
    if (roles.length && !roles.includes(req.user.role)) {
      console.error(`Access denied for user ${req.user.id}: Role '${req.user.role}' not in allowed roles [${roles.join(', ')}]`);
      return res.status(403).json({ error: 'Akses ditolak, role tidak sesuai' });
    }
    next();
  };
}

module.exports = { authenticate, authorize };