// // routes/users.js
// const express = require('express');
// const bcrypt = require('bcryptjs');
// const { PrismaClient } = require('../generated/prisma');

// const prisma = new PrismaClient();
// const router = express.Router();

// // ✅ Ambil semua user
// router.get('/', async (req, res) => {
//   try {
//     const users = await prisma.users.findMany();
//     res.json(users);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // ✅ Ambil user by ID
// router.get('/:id', async (req, res) => {
//   const { id } = req.params;
//   try {
//     const user = await prisma.users.findUnique({
//       where: { id: parseInt(id) },
//     });
//     if (!user) return res.status(404).json({ error: 'User tidak ditemukan' });
//     res.json(user);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // ✅ Tambah user baru
// router.post('/', async (req, res) => {
//   const { name, email, password, role } = req.body;
//   try {
//     const hashedPwd = await bcrypt.hash(password, 10);
//     const newUser = await prisma.users.create({
//       data: { name, email, password: hashedPwd, role },
//     });
//     res.json(newUser);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // ✅ Update user
// router.put('/:id', async (req, res) => {
//   const { id } = req.params;
//   const { name, email, password, role } = req.body;
//   try {
//     const updateData = { name, email, role };
//     if (password) {
//       updateData.password = await bcrypt.hash(password, 10);
//     }
//     const updatedUser = await prisma.users.update({
//       where: { id: parseInt(id) },
//       data: updateData,
//     });
//     res.json(updatedUser);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // ✅ Hapus user
// router.delete('/:id', async (req, res) => {
//   const { id } = req.params;
//   try {
//     await prisma.users.delete({
//       where: { id: parseInt(id) },
//     });
//     res.json({ message: 'User berhasil dihapus' });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// module.exports = router;
