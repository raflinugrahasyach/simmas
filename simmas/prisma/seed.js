// prisma/seed.js
const { PrismaClient } = require('../generated/prisma');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const adminPwd = await bcrypt.hash('admin123', 10);
  const guruPwd = await bcrypt.hash('guru123', 10);
  const siswaPwd = await bcrypt.hash('siswa123', 10);
  const dudiPwd = await bcrypt.hash('dudi123', 10);

  // Admin user
  const adminUser = await prisma.users.upsert({
    where: { email: 'admin@simmas.com' },
    update: {},
    create: {
      name: 'Administrator',
      email: 'admin@simmas.com',
      password: adminPwd,
      role: 'admin',
    },
  });

  // Guru user + profile
  const guruUser = await prisma.users.upsert({
    where: { email: 'guru@simmas.com' },
    update: {},
    create: {
      name: 'Guru Pembimbing',
      email: 'guru@simmas.com',
      password: guruPwd,
      role: 'guru',
    },
  });

  await prisma.guru.upsert({
    where: { nip: 'GURU001' },
    update: { user_id: guruUser.id },
    create: {
      user_id: guruUser.id,
      nip: 'GURU001',
      nama: 'Guru Pembimbing',
      alamat: 'Alamat Guru',
      telepon: '081234567890',
    },
  });

  // Siswa user + profile
  const siswaUser = await prisma.users.upsert({
    where: { email: 'siswa@simmas.com' },
    update: {},
    create: {
      name: 'Siswa Magang',
      email: 'siswa@simmas.com',
      password: siswaPwd,
      role: 'siswa',
    },
  });

  await prisma.siswa.upsert({
    where: { nis: 'SISWA001' },
    update: { user_id: siswaUser.id },
    create: {
      user_id: siswaUser.id,
      nama: 'Siswa Magang',
      nis: 'SISWA001',
      kelas: 'XI-RPL',
      jurusan: 'RPL',
      alamat: 'Alamat Siswa',
      telepon: '081234567891',
    },
  });

  // DUDI user + profile
  const dudiUser = await prisma.users.upsert({
    where: { email: 'dudi@company.com' },
    update: {},
    create: {
      name: 'DUDI Company',
      email: 'dudi@company.com',
      password: dudiPwd,
      role: 'dudi',
    },
  });

  // NOTE: nama_perusahaan bukan unique di schema, jadi pakai findFirst + update/create
  const existingDudi = await prisma.dudi.findFirst({
    where: { nama_perusahaan: 'DUDI Company' },
  });

  if (existingDudi) {
    await prisma.dudi.update({
      where: { id: existingDudi.id },
      data: {
        user_id: dudiUser.id,
        alamat: 'Jl. Contoh No.1',
        telepon: '081234567892',
        email: 'dudi@company.com',
        penanggung_jawab: 'Bapak Penanggung',
        status: 'pending',
      },
    });
  } else {
    await prisma.dudi.create({
      data: {
        user_id: dudiUser.id,
        nama_perusahaan: 'DUDI Company',
        alamat: 'Jl. Contoh No.1',
        telepon: '081234567892',
        email: 'dudi@company.com',
        penanggung_jawab: 'Bapak Penanggung',
        status: 'pending',
      },
    });
  }

  // School settings (npsn adalah unique di schema -> upsert aman)
  await prisma.schoolSettings.upsert({
    where: { npsn: '000000' },
    update: {},
    create: {
      npsn: '000000',
      nama_sekolah: 'SMK Contoh',
      alamat: 'Alamat Sekolah',
      telepon: '0271-000000',
      email: 'info@smkcontoh.sch.id',
      kepala_sekolah: 'Bapak Kepala',
    },
  });

  console.log('✅ Seeding selesai');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
