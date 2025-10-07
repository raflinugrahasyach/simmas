-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('admin', 'siswa', 'guru', 'dudi');

-- CreateEnum
CREATE TYPE "public"."Status" AS ENUM ('aktif', 'nonaktif', 'pending');

-- CreateEnum
CREATE TYPE "public"."StatusVerifikasi" AS ENUM ('pending', 'disetujui', 'ditolak');

-- CreateTable
CREATE TABLE "public"."Users" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(255),
    "email" VARCHAR(255),
    "email_verified_at" TIMESTAMP(6),
    "password" VARCHAR(255),
    "role" "public"."Role" NOT NULL,
    "created_at" TIMESTAMP(6),
    "updated_at" TIMESTAMP(6),

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Siswa" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER,
    "nama" VARCHAR(255),
    "nis" VARCHAR(50),
    "kelas" VARCHAR(50),
    "jurusan" VARCHAR(100),
    "alamat" TEXT,
    "telepon" VARCHAR(20),
    "created_at" TIMESTAMP(6),
    "updated_at" TIMESTAMP(6),

    CONSTRAINT "Siswa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Guru" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER,
    "nip" VARCHAR(50),
    "nama" VARCHAR(255),
    "alamat" TEXT,
    "telepon" VARCHAR(20),
    "created_at" TIMESTAMP(6),
    "updated_at" TIMESTAMP(6),

    CONSTRAINT "Guru_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Dudi" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER,
    "nama_perusahaan" VARCHAR(255),
    "alamat" TEXT,
    "telepon" VARCHAR(20),
    "email" VARCHAR(255),
    "penanggung_jawab" VARCHAR(255),
    "status" "public"."Status" NOT NULL,
    "created_at" TIMESTAMP(6),
    "updated_at" TIMESTAMP(6),

    CONSTRAINT "Dudi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Magang" (
    "id" SERIAL NOT NULL,
    "siswa_id" INTEGER,
    "dudi_id" INTEGER,
    "guru_id" INTEGER,
    "status" VARCHAR(15),
    "nilai_akhir" DECIMAL(5,2),
    "tanggal_mulai" DATE,
    "tanggal_selesai" DATE,
    "created_at" TIMESTAMP(6),
    "updated_at" TIMESTAMP(6),

    CONSTRAINT "Magang_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Logbook" (
    "id" SERIAL NOT NULL,
    "magang_id" INTEGER,
    "tanggal" DATE,
    "kegiatan" TEXT,
    "kendala" TEXT,
    "file" VARCHAR(500),
    "status_verifikasi" "public"."StatusVerifikasi" NOT NULL,
    "catatan_guru" TEXT,
    "catatan_dudi" TEXT,
    "created_at" TIMESTAMP(6),
    "updated_at" TIMESTAMP(6),

    CONSTRAINT "Logbook_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SchoolSettings" (
    "id" SERIAL NOT NULL,
    "logo_url" VARCHAR(500),
    "nama_sekolah" VARCHAR(255),
    "alamat" TEXT,
    "telepon" VARCHAR(20),
    "email" VARCHAR(255),
    "website" VARCHAR(255),
    "kepala_sekolah" VARCHAR(255),
    "npsn" VARCHAR(20),
    "created_at" TIMESTAMP(6),
    "updated_at" TIMESTAMP(6),

    CONSTRAINT "SchoolSettings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Users_email_key" ON "public"."Users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Siswa_nis_key" ON "public"."Siswa"("nis");

-- CreateIndex
CREATE UNIQUE INDEX "Guru_nip_key" ON "public"."Guru"("nip");

-- CreateIndex
CREATE UNIQUE INDEX "SchoolSettings_npsn_key" ON "public"."SchoolSettings"("npsn");

-- AddForeignKey
ALTER TABLE "public"."Siswa" ADD CONSTRAINT "Siswa_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."Users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."Guru" ADD CONSTRAINT "Guru_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."Users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."Dudi" ADD CONSTRAINT "Dudi_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."Users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."Magang" ADD CONSTRAINT "Magang_siswa_id_fkey" FOREIGN KEY ("siswa_id") REFERENCES "public"."Siswa"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."Magang" ADD CONSTRAINT "Magang_guru_id_fkey" FOREIGN KEY ("guru_id") REFERENCES "public"."Guru"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."Magang" ADD CONSTRAINT "Magang_dudi_id_fkey" FOREIGN KEY ("dudi_id") REFERENCES "public"."Dudi"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."Logbook" ADD CONSTRAINT "Logbook_magang_id_fkey" FOREIGN KEY ("magang_id") REFERENCES "public"."Magang"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
