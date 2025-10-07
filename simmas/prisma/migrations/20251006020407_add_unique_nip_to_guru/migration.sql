/*
  Warnings:

  - You are about to drop the `Dudi` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Guru` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Logbook` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Magang` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SchoolSettings` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Siswa` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `name` on table `Users` required. This step will fail if there are existing NULL values in that column.
  - Made the column `email` on table `Users` required. This step will fail if there are existing NULL values in that column.
  - Made the column `password` on table `Users` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "public"."StatusMagang" AS ENUM ('pending', 'diterima', 'ditolak', 'berlangsung', 'selesai', 'dibatalkan');

-- CreateEnum
CREATE TYPE "public"."StatusDudi" AS ENUM ('aktif', 'nonaktif', 'pending');

-- DropForeignKey
ALTER TABLE "public"."Dudi" DROP CONSTRAINT "Dudi_user_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Guru" DROP CONSTRAINT "Guru_user_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Logbook" DROP CONSTRAINT "Logbook_magang_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Magang" DROP CONSTRAINT "Magang_dudi_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Magang" DROP CONSTRAINT "Magang_guru_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Magang" DROP CONSTRAINT "Magang_siswa_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."Siswa" DROP CONSTRAINT "Siswa_user_id_fkey";

-- AlterTable
ALTER TABLE "public"."Users" ALTER COLUMN "name" SET NOT NULL,
ALTER COLUMN "name" SET DATA TYPE TEXT,
ALTER COLUMN "email" SET NOT NULL,
ALTER COLUMN "email" SET DATA TYPE TEXT,
ALTER COLUMN "email_verified_at" SET DATA TYPE TIMESTAMP(3),
ALTER COLUMN "password" SET NOT NULL,
ALTER COLUMN "password" SET DATA TYPE TEXT,
ALTER COLUMN "created_at" SET DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMP(3),
ALTER COLUMN "updated_at" SET DATA TYPE TIMESTAMP(3);

-- DropTable
DROP TABLE "public"."Dudi";

-- DropTable
DROP TABLE "public"."Guru";

-- DropTable
DROP TABLE "public"."Logbook";

-- DropTable
DROP TABLE "public"."Magang";

-- DropTable
DROP TABLE "public"."SchoolSettings";

-- DropTable
DROP TABLE "public"."Siswa";

-- DropEnum
DROP TYPE "public"."Status";

-- CreateTable
CREATE TABLE "public"."siswa" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "nama" TEXT NOT NULL,
    "nis" TEXT,
    "kelas" TEXT,
    "jurusan" TEXT,
    "alamat" TEXT,
    "telepon" TEXT,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "siswa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."guru" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "nip" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "alamat" TEXT,
    "telepon" TEXT,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "guru_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."dudi" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "nama_perusahaan" TEXT NOT NULL,
    "alamat" TEXT,
    "telepon" TEXT,
    "email" TEXT,
    "penanggung_jawab" TEXT,
    "status" "public"."StatusDudi" NOT NULL DEFAULT 'pending',
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "dudi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."magang" (
    "id" SERIAL NOT NULL,
    "siswa_id" INTEGER,
    "dudi_id" INTEGER,
    "guru_id" INTEGER,
    "status" "public"."StatusMagang" NOT NULL DEFAULT 'pending',
    "nilai_akhir" DECIMAL(5,2),
    "tanggal_mulai" DATE,
    "tanggal_selesai" DATE,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "magang_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."logbook" (
    "id" SERIAL NOT NULL,
    "magang_id" INTEGER NOT NULL,
    "tanggal" DATE,
    "kegiatan" TEXT,
    "kendala" TEXT,
    "file" VARCHAR(500),
    "status_verifikasi" "public"."StatusVerifikasi" NOT NULL DEFAULT 'pending',
    "catatan_guru" TEXT,
    "catatan_dudi" TEXT,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "logbook_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."school_settings" (
    "id" SERIAL NOT NULL,
    "logo_url" VARCHAR(800),
    "nama_sekolah" TEXT NOT NULL,
    "alamat" TEXT,
    "telepon" TEXT,
    "email" TEXT,
    "website" TEXT,
    "kepala_sekolah" TEXT,
    "npsn" VARCHAR(20),
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "school_settings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "siswa_user_id_key" ON "public"."siswa"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "guru_user_id_key" ON "public"."guru"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "guru_nip_key" ON "public"."guru"("nip");

-- CreateIndex
CREATE UNIQUE INDEX "dudi_user_id_key" ON "public"."dudi"("user_id");

-- AddForeignKey
ALTER TABLE "public"."siswa" ADD CONSTRAINT "siswa_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."guru" ADD CONSTRAINT "guru_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."dudi" ADD CONSTRAINT "dudi_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."magang" ADD CONSTRAINT "magang_siswa_id_fkey" FOREIGN KEY ("siswa_id") REFERENCES "public"."siswa"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."magang" ADD CONSTRAINT "magang_guru_id_fkey" FOREIGN KEY ("guru_id") REFERENCES "public"."guru"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."magang" ADD CONSTRAINT "magang_dudi_id_fkey" FOREIGN KEY ("dudi_id") REFERENCES "public"."dudi"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."logbook" ADD CONSTRAINT "logbook_magang_id_fkey" FOREIGN KEY ("magang_id") REFERENCES "public"."magang"("id") ON DELETE CASCADE ON UPDATE CASCADE;
